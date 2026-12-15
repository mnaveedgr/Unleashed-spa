import { SPA_INFO } from '../data/spaContent';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer className="bg-[#181D1C] text-white/80 border-t border-white/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <SafeImage
                src={SPA_INFO.logo}
                alt="Unleashed Spa emblem"
                className="w-7 h-6 object-contain"
              />
              <span className="font-display text-lg font-semibold text-white">
                {SPA_INFO.name}
              </span>
            </a>
            <p className="text-sm text-white/65 max-w-sm leading-relaxed">
              Locally-owned, family-run dog and cat grooming salon serving Manhattan’s East Village since {SPA_INFO.foundedYear}.
            </p>
          </div>

          <div className="md:col-span-4 space-y-1.5 text-sm">
            <p className="font-semibold text-white mb-2">Visit &amp; Hours</p>
            <p>{SPA_INFO.addressLine1}</p>
            <p>{SPA_INFO.addressLine2}</p>
            <p className="tabular-nums pt-1">
              <a href={SPA_INFO.phoneHref} className="hover:text-white transition-colors">
                {SPA_INFO.phone}
              </a>
              {' · '}
              <a href={SPA_INFO.emailHref} className="hover:text-white transition-colors">
                {SPA_INFO.email}
              </a>
            </p>
            <p className="tabular-nums text-white/65">{SPA_INFO.hours}</p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-semibold text-white mb-2">Explore</p>
            <ul className="space-y-1.5">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Salon Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Client Reviews
                </a>
              </li>
              <li>
                <a
                  href={SPA_INFO.facebookPhotosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Facebook Photos
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>© 2026 Unleashed Spa. All Rights Reserved.</p>
          <a href="#top" className="hover:text-white transition-colors">
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}
