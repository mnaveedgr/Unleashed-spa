import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { CLIENT_REVIEWS, SPA_INFO } from '../data/spaContent';

export function ReviewsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentReview = CLIENT_REVIEWS[activeIndex];

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CLIENT_REVIEWS.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(next, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      id="reviews"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-16 sm:py-24 bg-[#181D1C] text-white"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Top Row: Heading & Proof Context */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#74B8C1] mb-2">
              4.5 / 5 Stars · 200+ Google Reviews · Top Five-Star Yelp Reviews in NYC
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance leading-[1.14]">
              Trusted by East Village pet parents for gentle hands and honest care.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={SPA_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/18 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Review Us on Google</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Slider Stage */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Active Quote Panel */}
          <div className="lg:col-span-8 min-h-[260px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentReview.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center gap-1.5 text-[#D8B26E]" aria-label={`${currentReview.rating} out of 5 stars`}>
                  {Array.from({ length: currentReview.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="ml-2 text-xs font-medium tracking-wide text-white/70">
                    {currentReview.highlight}
                  </span>
                </div>

                <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.45] text-white/95">
                  “{currentReview.quote}”
                </p>

                <footer className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75 tracking-wide">
                  <span className="font-semibold text-white">{currentReview.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentReview.petContext}</span>
                  {currentReview.groomerMentioned && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#74B8C1]">
                        Stylist: {currentReview.groomerMentioned}
                      </span>
                    </>
                  )}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Clickable Reviewer Index */}
          <div className="lg:col-span-4 space-y-2.5">
            {CLIENT_REVIEWS.map((review, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white/10 border-[#74B8C1]/60'
                      : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-white">
                      {review.author}
                    </span>
                    <span className="text-xs text-white/60 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs text-white/70 mt-1 truncate">
                    {review.petContext}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
