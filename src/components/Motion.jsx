import { motion } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1];
const VIEWPORT_CONFIG = { once: true, amount: 0.12 };

/**
 * Reusable scroll-triggered fade-up animation wrapper.
 */
export function FadeUp({
  children,
  delay = 0,
  duration = 0.55,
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
  staggerDelay = 0.08,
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
export function StaggerItem({ children, y = 22, duration = 0.5, className = '' }) {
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
