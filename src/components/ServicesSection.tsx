import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Check, Clock, Info } from 'lucide-react';
import {
  SERVICES,
  ServiceCategory,
  WALK_IN_SERVICES,
  SPECIAL_FEES,
  GroomingService,
} from '../data/spaContent';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (cat: ServiceCategory) => void;
  onSelectServiceForBooking: (service: GroomingService) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'dog', label: 'Dog Grooming' },
  { id: 'cat', label: 'Cat Grooming' },
  { id: 'specialty', label: 'Specialty & Coat Care' },
];

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="services" className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#181D1C]/8">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#2E6F78] mb-2">
              Professional Pet Grooming Services in Manhattan, NYC
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#181D1C] text-balance leading-[1.12]">
              Every appointment begins with a detailed consultation.
            </h2>
            <p className="text-base text-[#525B59] mt-3 leading-relaxed">
              At Unleashed Spa, it is our goal to exceed your expectations. Pricing varies within each tier based on breed, coat condition, size, and temperament.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter grooming services"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#F1F4F3] rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(tab.id)}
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
        </div>

        {/* Service Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col bg-[#FAF9F7] rounded-2xl border border-[#181D1C]/10 overflow-hidden transition-colors duration-200 hover:border-[#2E6F78]/40 ${
                  service.featured && activeCategory === 'all' && service.id === 'full-grooming'
                    ? 'lg:col-span-2 lg:grid lg:grid-cols-12'
                    : ''
                }`}
              >
                {/* Media Frame */}
                <div
                  className={`relative overflow-hidden bg-[#E9EEEC] ${
                    service.featured && activeCategory === 'all' && service.id === 'full-grooming'
                      ? 'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Body */}
                <div
                  className={`flex flex-col justify-between p-6 sm:p-7 ${
                    service.featured && activeCategory === 'all' && service.id === 'full-grooming'
                      ? 'lg:col-span-7'
                      : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-xs font-medium text-[#525B59] tabular-nums">
                        {service.number}. {service.categoryLabel}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#2E6F78] tabular-nums whitespace-nowrap shrink-0">
                        {service.priceRange}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181D1C] mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#525B59] mb-5">
                      {service.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {service.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#181D1C]/85"
                        >
                          <Check
                            className="w-4 h-4 text-[#2E6F78] shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {service.note && (
                      <p className="text-xs leading-relaxed text-[#525B59] pt-3 border-t border-[#181D1C]/8 mb-5">
                        {service.note}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForBooking(service)}
                      className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#181D1C] bg-[#FFFFFF] hover:bg-[#2E6F78] hover:text-white border border-[#181D1C]/12 hover:border-[#2E6F78] rounded-lg transition-colors duration-150 cursor-pointer"
                    >
                      <span>Select {service.title}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Walk-In Services & Transparent Policy Band */}
        <div className="mt-14 pt-12 border-t border-[#181D1C]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Walk-in Care */}
          <div className="lg:col-span-6 bg-[#F1F4F3] rounded-2xl p-6 sm:p-8 border border-[#181D1C]/8">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#2E6F78] mb-2">
              <Clock className="w-4 h-4" />
              <span className="tabular-nums">Walk-In Services · Daily 9:00 AM – 3:00 PM</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#181D1C] mb-3">
              Quick hygiene touch-ups, no appointment needed.
            </h3>
            <p className="text-sm text-[#525B59] leading-relaxed mb-6">
              Stop by 218 Avenue B between 9:00 AM and 3:00 PM any day of the week for fast, gentle maintenance services.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WALK_IN_SERVICES.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#181D1C] py-2 border-b border-[#181D1C]/8"
                >
                  <Check className="w-4 h-4 text-[#2E6F78] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Special Fees & Salon Policies */}
          <div className="lg:col-span-6 bg-[#FAF9F7] rounded-2xl p-6 sm:p-8 border border-[#181D1C]/10">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#525B59] mb-2">
              <Info className="w-4 h-4 text-[#2E6F78]" />
              <span>Salon Guidelines &amp; Special Fees</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#181D1C] mb-3">
              Transparent care policies for pet safety.
            </h3>
            <p className="text-sm text-[#525B59] leading-relaxed mb-5">
              Every fee is discussed transparently during your check-in consultation before grooming begins.
            </p>
            <dl className="space-y-3.5">
              {SPECIAL_FEES.map((fee) => (
                <div key={fee.title} className="pb-3 border-b border-[#181D1C]/8 last:border-b-0 last:pb-0">
                  <dt className="text-sm font-semibold text-[#181D1C]">{fee.title}</dt>
                  <dd className="text-xs sm:text-sm text-[#525B59] mt-0.5 leading-relaxed">
                    {fee.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
