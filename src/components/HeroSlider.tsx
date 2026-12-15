import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, ServiceCategory } from '../data/spaContent';
import { SafeImage } from './SafeImage';

interface HeroSliderProps {
  onBookClick: () => void;
  onExploreCategory: (category: ServiceCategory) => void;
}

const SLIDE_DURATION_MS = 6500;

export function HeroSlider({ onBookClick, onExploreCategory }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const currentSlide = HERO_SLIDES[activeIndex];

  const goToSlide = useCallback(
    (nextIndex: number, dir?: 1 | -1) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      setDirection(dir ?? (normalized >= activeIndex ? 1 : -1));
      setActiveIndex(normalized);
    },
    [activeIndex],
  );

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1, 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1, -1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="top"
      aria-label="Featured Unleashed Spa Grooming Showcase"
      className="relative overflow-hidden bg-[#FAF9F7] pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#2E6F78] mb-4">
                    {currentSlide.kicker}
                  </p>

                  <h1 className="font-display text-[clamp(2.25rem,3.9vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#181D1C] text-balance mb-5">
                    {currentSlide.headline}
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-[#525B59] max-w-[54ch] mb-8">
                    {currentSlide.subheadline}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Row: Single Dominant Primary CTA + Clean Text Secondary Action */}
              <div className="flex flex-wrap items-center gap-5 mb-10">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 text-sm sm:text-base font-semibold text-white bg-[#2E6F78] hover:bg-[#22555C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E6F78]"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onExploreCategory(currentSlide.targetCategory)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm sm:text-base font-semibold text-[#181D1C] hover:text-[#2E6F78] underline underline-offset-4 decoration-[#181D1C]/25 hover:decoration-[#2E6F78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Grooming Packages</span>
                </button>
              </div>
            </div>

            {/* Slider Controls & Animated Progress Track */}
            <div className="pt-6 border-t border-[#181D1C]/10">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`Show slide ${idx + 1}: ${slide.captionTitle}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`min-h-[40px] px-3 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#181D1C] text-white'
                            : 'bg-[#F1F4F3] text-[#525B59] hover:text-[#181D1C] hover:bg-[#E4EAE8]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#181D1C]/12 text-[#525B59] hover:text-[#181D1C] hover:bg-[#F1F4F3] transition-colors cursor-pointer"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#181D1C]/12 text-[#525B59] hover:text-[#181D1C] hover:bg-[#F1F4F3] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#181D1C]/12 text-[#525B59] hover:text-[#181D1C] hover:bg-[#F1F4F3] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active Slide Timer Bar */}
              <div className="w-full h-[2px] bg-[#181D1C]/10 overflow-hidden rounded-full">
                {!isPaused && (
                  <motion.div
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="h-full bg-[#2E6F78]"
                  />
                )}
                {isPaused && (
                  <div className="h-full w-full bg-[#2E6F78]/40" />
                )}
              </div>
            </div>
          </div>

          {/* Right Photographic Slider Column */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-[#E9EEEC] border border-[#181D1C]/10">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 36, scale: 1.04 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -28 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={currentSlide.image}
                    alt={currentSlide.alt}
                    loading="eager"
                    fallbackTitle={currentSlide.captionTitle}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Measured Contrast Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white z-10 pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`caption-${currentSlide.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-xs font-medium tracking-wide text-white/80 mb-1 tabular-nums">
                      0{activeIndex + 1} / 0{HERO_SLIDES.length}
                    </p>
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {currentSlide.captionTitle}
                    </h2>
                    <p className="text-sm text-white/85 mt-1">{currentSlide.captionDetail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Thumbnail Strip Below Main Visual */}
            <div className="grid grid-cols-4 gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Select preview ${slide.captionTitle}`}
                    className={`group relative h-16 sm:h-20 rounded-xl overflow-hidden border transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[#2E6F78] ring-2 ring-[#2E6F78]/30'
                        : 'border-[#181D1C]/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={slide.image}
                      alt={slide.captionTitle}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Salon Credentials Strip Below Hero Split */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#181D1C]/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181D1C] tabular-nums">
              Since 2008
            </p>
            <p className="text-sm text-[#525B59] mt-1">
              Family-run in the East Village
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181D1C] tabular-nums">
              4.5 / 5 Stars
            </p>
            <p className="text-sm text-[#525B59] mt-1">
              200+ Google &amp; top NYC Yelp reviews
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181D1C] tabular-nums">
              9 AM – 5 PM
            </p>
            <p className="text-sm text-[#525B59] mt-1">
              Open Monday through Sunday
            </p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#181D1C] tabular-nums">
              9 AM – 3 PM
            </p>
            <p className="text-sm text-[#525B59] mt-1">
              Daily walk-in nails, ears &amp; hygiene
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
