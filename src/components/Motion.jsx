import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.25, 0.1, 0.25, 1];
const VIEWPORT_CONFIG = { once: true, amount: 0.1 };

/**
 * Reusable scroll-triggered fade-up animation wrapper.
 */
export function FadeUp({
  children,
  delay = 0,
  duration = 0.8,
  y = 24,
  immediate = false,
  className = '',
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration, delay, ease: EASE_OUT }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grids and lists.
 */
export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  immediate = false,
  className = '',
}) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Child item inside StaggerContainer with fade-up entrance.
 */
export function StaggerItem({ children, y = 22, duration = 0.75, className = '' }) {
  const itemVariants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: EASE_OUT },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered count-up formatter for stat values (e.g. "1988", "1,500+", "ISO").
 * Preserves comma formatting and non-numeric suffixes, and respects reduced motion.
 */
export function CountUpValue({ value, duration = 2.0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const raw = String(value ?? '');
  const match = raw.match(/^([\d,]+)(.*)$/);
  const isNumeric = Boolean(match);
  const target = isNumeric ? Number(match[1].replace(/,/g, '')) : 0;
  const hasComma = isNumeric && match[1].includes(',');
  const suffix = isNumeric ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!isNumeric || prefersReducedMotion || !isInView) return undefined;

    const controls = animate(0, target, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        setDisplayNum(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, isNumeric, target, duration, prefersReducedMotion]);

  if (!isNumeric) {
    return <span ref={ref}>{raw}</span>;
  }

  const shownNum = prefersReducedMotion ? target : displayNum;
  const formatted = hasComma ? shownNum.toLocaleString('en-US') : String(shownNum);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}
