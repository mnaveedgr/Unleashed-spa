import { motion } from 'motion/react';
import { ABOUT_HIGHLIGHTS, SPA_INFO } from '../data/spaContent';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({ onBookClick }: AboutSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#181D1C]/8">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Photographic Composition */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-2 relative rounded-2xl overflow-hidden bg-[#E9EEEC] border border-[#181D1C]/10 min-h-[300px]"
            >
              <SafeImage
                src="./images/unleashed/home_hero_2026.jpg"
                alt="Happy apricot poodle outside Unleashed Spa on Avenue B"
                fallbackTitle="East Village Family Salon"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl overflow-hidden bg-[#F1F4F3] border border-[#181D1C]/10 aspect-[4/5]"
            >
              <SafeImage
                src="./images/unleashed/home_img5.png"
                alt="Freshly groomed Yorkshire Terrier portrait"
                fallbackTitle="Yorkie Styling"
                className="w-full h-full object-contain pt-4 px-2"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl overflow-hidden bg-[#E9EEEC] border border-[#181D1C]/10 aspect-[4/5]"
            >
              <SafeImage
                src="./images/unleashed/about_3.jpeg"
                alt="Groomed toy poodle wearing a playful bandana at Unleashed Spa"
                fallbackTitle="Happy Client"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Right Narrative & Editorial Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#2E6F78] mb-2">
                About Unleashed Spa · {SPA_INFO.neighborhood}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#181D1C] text-balance leading-[1.12] mb-5">
                Pampering your pets from head to paws since 2008.
              </h2>
              <p className="text-base sm:text-lg text-[#525B59] leading-relaxed mb-4">
                Visit us at Unleashed Spa and let our stylists give your pet the total salon experience. After all, who doesn’t love a makeover? We are a locally-owned, family-run business in the East Village since 2008 that loves cats and dogs equally.
              </p>
              <p className="text-base text-[#525B59] leading-relaxed mb-9">
                As pet owners ourselves, we realized there was a need for a calm, safe, and welcoming grooming studio in the East Village. We founded Unleashed Spa to bridge that gap—pairing expert scissoring and coat care with honest, stress-free hospitality for both pet and parent.
              </p>

              {/* Clean Numbered Pillars (hairline separated, zero left accent stripes) */}
              <div className="border-t border-[#181D1C]/10 divide-y divide-[#181D1C]/10">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div key={item.number} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#2E6F78] tabular-nums">
                        {item.number}.
                      </span>
                      <h3 className="text-base font-semibold text-[#181D1C]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-8 text-sm leading-relaxed text-[#525B59]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#181D1C] hover:bg-[#2E6F78] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                Schedule a Consultation
              </button>
              <a
                href={SPA_INFO.facebookPhotosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#2E6F78] hover:text-[#22555C] underline underline-offset-4"
              >
                Follow Our Grooming Photos on Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
