import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto, SPA_INFO } from '../data/spaContent';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'all' | GalleryPhoto['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Salon Photos' },
  { id: 'dogs', label: 'Dogs & Coat Care' },
  { id: 'teddy-cuts', label: 'Teddy & Puppy Cuts' },
  { id: 'cats', label: 'Cat Grooming' },
];

export function GallerySlider() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-[#FAF9F7] border-t border-[#181D1C]/8 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#2E6F78] mb-2">
              Real Salon Transformations · East Village Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181D1C] text-balance leading-[1.14]">
              Freshly styled coats from our Avenue B tables.
            </h2>
            <p className="text-base text-[#525B59] mt-3 leading-relaxed">
              Browse recent dog and cat makeovers, or visit our Facebook photo archive for hundreds more neighborhood portraits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SPA_INFO.facebookPhotosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-[#181D1C] bg-[#FFFFFF] hover:bg-[#F1F4F3] border border-[#181D1C]/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Facebook Photos</span>
              <ExternalLink className="w-4 h-4 text-[#2E6F78]" />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack('prev')}
                aria-label="Scroll gallery left"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FFFFFF] border border-[#181D1C]/12 text-[#181D1C] hover:bg-[#F1F4F3] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('next')}
                aria-label="Scroll gallery right"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#FFFFFF] border border-[#181D1C]/12 text-[#181D1C] hover:bg-[#F1F4F3] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery photos"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F1F4F3] rounded-xl mb-8"
        >
          {GALLERY_FILTERS.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.id)}
                className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFFFFF] text-[#181D1C] shadow-xs'
                    : 'text-[#525B59] hover:text-[#181D1C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Carousel Track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [scrollbar-width:thin]"
        >
          {visiblePhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex-none w-[280px] sm:w-[330px] lg:w-[360px] snap-start text-left bg-[#FFFFFF] rounded-2xl border border-[#181D1C]/10 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2E6F78]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9EEEC]">
                <SafeImage
                  src={photo.image}
                  alt={photo.alt}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150 backdrop-blur-xs">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-white/80 mb-1">
                    {photo.breedOrService}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {photo.title}
                  </h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxPhoto.title}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#181D1C] text-white rounded-2xl overflow-hidden border border-white/15"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div>
                  <p className="text-xs text-white/70 tabular-nums">
                    {lightboxIndex + 1} / {visiblePhotos.length} · {activeLightboxPhoto.breedOrService}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold">
                    {activeLightboxPhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image preview"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center max-h-[72vh]">
                <SafeImage
                  src={activeLightboxPhoto.image}
                  alt={activeLightboxPhoto.alt}
                  className="max-h-[72vh] w-auto object-contain"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                  }
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
