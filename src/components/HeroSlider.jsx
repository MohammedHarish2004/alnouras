import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';

const AUTO_ADVANCE_MS = 5000;
const EASE_OUT = [0.16, 1, 0.3, 1];

export default function HeroSlider() {
  const slides = siteConfig.heroSlides;
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setTimeout(nextSlide, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, nextSlide]);

  const current = slides[activeIndex];

  return (
    <section
      className="relative overflow-hidden border-b border-slate-200 bg-[#F4F6F9]"
      aria-roledescription="carousel"
      aria-label="Featured Waste Transportation Services"
    >
      <div className="mx-auto container px-4 py-8 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column (Order 2 on mobile, Order 1 on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                <div className="inline-flex items-center gap-2 border-l-4 border-[#315B9A] pl-3">
                  <span className="text-xs font-bold tracking-[0.12em] text-[#315B9A] uppercase">
                    {current.eyebrow}
                  </span>
                </div>

                <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                  {current.headline}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#17191D]/80 sm:text-lg">
                  {current.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={current.primaryCta.to}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0B1D36] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#315B9A]"
                  >
                    {current.primaryCta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    to={current.secondaryCta.to}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#0B1D36] bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1D36] transition-colors hover:bg-[#0B1D36] hover:text-white"
                  >
                    {current.secondaryCta.label}
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Controls & Dots */}
            <div className="mt-10 flex items-center gap-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-8 bg-[#0B1D36]'
                          : 'w-2.5 bg-slate-300 hover:bg-[#315B9A]'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B1D36] transition-colors hover:border-[#0B1D36] hover:bg-[#0B1D36] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B1D36] transition-colors hover:border-[#0B1D36] hover:bg-[#0B1D36] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* <span className="ml-auto hidden text-xs font-semibold tracking-widest text-slate-500 sm:inline">
                0{activeIndex + 1} / 0{slides.length}
              </span> */}
            </div>
          </div>

          {/* Right Vehicle Image Column (Order 1 on mobile, Order 2 on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B1D36]">
                {slides.map((slide, idx) => (
                  <img
                    key={slide.id}
                    src={slide.image}
                    alt={slide.imageAlt}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                      idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  />
                ))}
              </div>
              {/* Subtle corporate strip */}
              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#0B1D36] px-4 py-2.5 text-xs font-medium text-white">
                <span>Dubai Municipality Approved Operations</span>
                <span className="text-[#9EC1F5]">Dubai, UAE</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
