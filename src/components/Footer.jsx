import { footerProductLinks, footerQuickLinks } from '../data/medcoreData';

export default function Footer() {
  return (
    <footer className="bg-footer-navy text-pure-white border-t border-primary-30">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect width="36" height="36" rx="6" fill="#007BC3" />
                <path d="M18 8V28M8 18H28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
                <circle cx="18" cy="18" r="4" fill="#00466B" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-pure-white leading-none" data-design-text-token="title-lg">
                  MedCore
                </span>
                <span
                  className="font-label text-label-sm text-primary-90 uppercase tracking-wider"
                  data-design-text-token="label-sm"
                >
                  Medical Gas Systems
                </span>
              </div>
            </div>
            <p className="font-body text-body-md text-primary-90 max-w-xs" data-design-text-token="body-md">
              Global leader in medical gas pipeline equipment, laboratory gas distribution, and clinical vacuum
              engineering.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded border border-primary-30 flex items-center justify-center text-pure-white hover:bg-primary-30 transition-colors duration-state-change"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="w-9 h-9 rounded border border-primary-30 flex items-center justify-center text-pure-white hover:bg-primary-30 transition-colors duration-state-change"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {footerQuickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
                    data-design-text-token="body-md"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products & Solutions */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              Products &amp; Services
            </h3>
            <ul className="flex flex-col gap-2">
              {footerProductLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
                    data-design-text-token="body-md"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-title text-title-md text-pure-white" data-design-text-token="title-md">
              Corporate Contact
            </h3>
            <div className="flex flex-col gap-2 font-body text-body-md text-primary-90">
              <p data-design-text-token="body-md">
                MedCore Engineering Park, Suite 400
                <br />
                Charlotte, NC 28273, USA
              </p>
              <p className="tabular-nums" data-design-text-token="body-md">
                +1 (888) 463-3427
              </p>
              <p data-design-text-token="body-md">engineering@medcore-gas.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-md text-primary-90" data-design-text-token="body-md">
            © 2026 MedCore Medical Gas Systems. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
              data-design-text-token="body-md"
            >
              Privacy Policy
            </a>
            <a
              href="#contact"
              className="font-body text-body-md text-primary-90 hover:text-pure-white transition-colors duration-state-change"
              data-design-text-token="body-md"
            >
              ISO Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
