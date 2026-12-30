import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import rasBg from '../assets/ras.jpg';
import equipments from '../data/equipments.json';
import ImageWithSkeleton from './ImageWithSkeleton';
import { FadeUp } from './Motion';

const AUTO_ADVANCE_MS = 5000;
const SLIDE_EASE = [0.25, 0.1, 0.25, 1];

function useSlidesPerView() {
  const getCount = () => {
    if (typeof window === 'undefined') return 3.18;
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3.18;
  };

  const [slidesPerView, setSlidesPerView] = useState(getCount);

  useEffect(() => {
    const onResize = () => setSlidesPerView(getCount());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return slidesPerView;
}

export default function EquipmentShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slidesPerView = useSlidesPerView();
  const total = equipments.length;
  const visibleWhole = Math.floor(slidesPerView);
  const maxIndex = Math.max(0, total - visibleWhole);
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
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col lg:flex-row lg:items-stretch">
          {/* Left Dramatic Fleet Backdrop Photo */}
          <FadeUp className="lg:w-[44%] lg:shrink-0">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-[#0B1D36] sm:h-96 lg:h-full lg:min-h-[560px]">
              <ImageWithSkeleton
                src={rasBg}
                alt="Al Nouras heavy-duty skip and hook loader fleet in Dubai"
                skeletonClassName="bg-[#132C4E]"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/75 via-[#0B1D36]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-6 bottom-6 left-6 text-white">
                <span className="inline-block rounded-full bg-[#C8232C] px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase">
                  70+ GPS-Tracked Vehicles
                </span>
                <p className="mt-2 text-lg font-bold leading-snug">
                  Compactor Trucks, Skip Loaders &amp; Trailers Across Dubai
                </p>
              </div>
            </div>
          </FadeUp>

          {/* Right Header + Overlapping Horizontal Sliding Carousel */}
          <div className="relative z-10 mt-10 flex min-w-0 flex-1 flex-col justify-center lg:mt-0 lg:py-6">
            <FadeUp delay={0.08}>
              <div className="lg:pl-12">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-7 bg-[#0B1D36]" aria-hidden="true" />
                  <p className="text-xs font-bold tracking-[0.14em] text-[#0B1D36] uppercase">
                    Our Fleet
                  </p>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1D36] sm:text-4xl">
                  Our Waste Collection Vehicles
                </h2>
              </div>
            </FadeUp>

            {/* Continuous Horizontal Track Carousel (1 card on mobile, 3+ peek on desktop) */}
            <div className="mt-8 overflow-hidden lg:-ml-40">
              <motion.div
                animate={{ x: `-${safeIndex * stepPct}%` }}
                transition={{ duration: 0.75, ease: SLIDE_EASE }}
                className="-mx-2.5 flex"
              >
                {equipments.map((item) => (
                  <div
                    key={item.id}
                    style={{ flex: `0 0 ${stepPct}%` }}
                    className="min-w-0 px-2.5"
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-md transition-all duration-200 hover:border-[#0B1D36]">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1D36]">
                        <ImageWithSkeleton
                          src={item.image}
                          alt={item.imageAlt}
                          loading="eager"
                          skeletonClassName="bg-slate-200"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <h3 className="text-lg font-bold text-[#0B1D36]">
                            {item.name}
                          </h3>
                          {item.capacity && (
                            <p className="mt-1 text-xs font-bold text-[#C8232C]">
                              {item.capacity}
                            </p>
                          )}
                          {item.dimensions && (
                            <p className="mt-1 text-[11px] font-semibold text-[#0B1D36]/75">
                              {item.dimensions}
                            </p>
                          )}
                          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#17191D]/80">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-5">
                          <Link
                            to="/equipments"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#0B1D36] bg-white px-4 py-2 text-xs font-bold text-[#0B1D36] transition-colors hover:bg-[#0B1D36] hover:text-white"
                          >
                            Explore Vehicle
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Bottom Controls Row (Red CTA + Red Circular Arrows) */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 lg:pl-12">
              <Link
                to="/equipments"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C8232C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A31B22]"
              >
                View All Fleet &amp; Equipments
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous vehicle"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8232C]/25 bg-[#FDF2F2] text-[#C8232C] transition-colors hover:bg-[#C8232C] hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next vehicle"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C8232C]/25 bg-[#FDF2F2] text-[#C8232C] transition-colors hover:bg-[#C8232C] hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
