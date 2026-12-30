import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import ImageWithSkeleton from './ImageWithSkeleton';
import { StaggerContainer, StaggerItem } from './Motion';

export default function GalleryGrid({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showNext, showPrev]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <StaggerContainer
        staggerDelay={0.12}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, idx) => (
          <StaggerItem key={item.id}>
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={item.alt || `View gallery image ${idx + 1}`}
              className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6F9] transition-all duration-200 hover:border-[#315B9A] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315B9A]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ImageWithSkeleton
                  src={item.image}
                  alt={item.alt || `Al Nouras gallery image ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#0B1D36]/0 transition-colors duration-300 group-hover:bg-[#0B1D36]/30">
                  <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-white text-[#0B1D36] opacity-0 shadow transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                    <Expand className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1D36]/92 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.alt || 'Gallery image preview'}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1D36]/85 text-white transition-colors hover:bg-white hover:text-[#0B1D36]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[82vh] items-center justify-center bg-black">
                <img
                  src={activeItem.image}
                  alt={activeItem.alt || 'Al Nouras gallery image'}
                  className="max-h-[82vh] w-auto object-contain"
                />

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1D36]/80 text-white transition-colors hover:bg-[#315B9A]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1D36]/80 text-white transition-colors hover:bg-[#315B9A]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
