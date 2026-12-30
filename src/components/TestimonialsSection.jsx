import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star, User } from 'lucide-react';
import testimonials from '../data/testimonials.json';
import { FadeUp } from './Motion';

const AUTO_ADVANCE_MS = 5500;
const SLIDE_EASE = [0.25, 0.1, 0.25, 1];

function useSlidesPerView() {
  const getCount = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [slidesPerView, setSlidesPerView] = useState(getCount);

  useEffect(() => {
    const onResize = () => setSlidesPerView(getCount());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return slidesPerView;
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesPerView = useSlidesPerView();
  const total = testimonials.length;
  const maxIndex = Math.max(0, total - slidesPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const stepPct = 100 / slidesPerView;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  useEffect(() => {
    const timer = setTimeout(handleNext, AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [safeIndex, handleNext]);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <FadeUp>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.16em] text-[#0B1D36] uppercase">
                  Testimonials
                </p>
              </div>
              <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl lg:text-5xl">
                What Our Clients Say
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#17191D]/75">
                Trusted by more than 1,500 business units and residential complexes across Dubai for reliable waste collection, pre-acceptance support, and courteous service.
              </p>
            </div>
          </div>
        </FadeUp>

        {/* Continuous Horizontal Track Carousel */}
        <div className="relative mt-12 flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8232C] text-white shadow-sm transition-colors hover:bg-[#A31B22] lg:inline-flex"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="min-w-0 flex-1 overflow-hidden">
            <motion.div
              animate={{ x: `-${safeIndex * stepPct}%` }}
              transition={{ duration: 0.75, ease: SLIDE_EASE }}
              className="-mx-3 flex"
            >
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  style={{ flex: `0 0 ${stepPct}%` }}
                  className="min-w-0 px-3"
                >
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-200 hover:border-[#0B1D36]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F6F9] text-slate-400">
                      <User className="h-7 w-7" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#0B1D36]">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">{item.role}</p>

                    <div className="mt-3 flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#C8232C] text-[#C8232C]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#17191D]/80">
                      {item.quote}
                    </p>
                  </article>
                </div>
              ))}
            </motion.div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8232C] text-white shadow-sm transition-colors hover:bg-[#A31B22] lg:inline-flex"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Mobile / Tablet Carousel Arrows */}
        <div className="mt-8 flex items-center justify-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8232C] text-white transition-colors hover:bg-[#A31B22]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8232C] text-white transition-colors hover:bg-[#A31B22]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
