import { useState } from 'react';
import { mobileNavLinks, navDropdowns } from '../data/medcoreData';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-primary-blue text-pure-white border-b border-primary-40">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Company Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white rounded"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect width="36" height="36" rx="6" fill="#00466B" />
            <path d="M18 8V28M8 18H28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <circle cx="18" cy="18" r="4" fill="#007BC3" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
          <div className="flex flex-col">
            <span
              className="font-headline text-title-lg leading-none text-pure-white tracking-tight"
              data-design-text-token="title-lg"
            >
              MedCore
            </span>
            <span
              className="font-label text-label-sm text-pure-white uppercase tracking-wider"
              data-design-text-token="label-sm"
            >
              Medical Gas Systems
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="#home"
            className="font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
            data-design-text-token="label-lg"
          >
            Home
          </a>
          <a
            href="#about"
            className="font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
            data-design-text-token="label-lg"
          >
            About Us
          </a>

          {navDropdowns.map((dropdown) => (
            <div key={dropdown.label} className="relative group">
              <a
                href={dropdown.href}
                className="inline-flex items-center gap-1 font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
                data-design-text-token="label-lg"
              >
                <span>{dropdown.label}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div
                className={`invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-state-change absolute left-0 top-full pt-2 ${dropdown.widthClass} z-50`}
              >
                <div className="bg-pure-white text-text-dark border border-light-outline rounded-md py-2 shadow-sm">
                  {dropdown.items.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block px-4 py-2.5 font-body text-body-md text-text-dark hover:bg-light-background hover:text-dark-navy transition-colors duration-state-change"
                      data-design-text-token="body-md"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <a
            href="#resources"
            className="font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
            data-design-text-token="label-lg"
          >
            Resources
          </a>
          <a
            href="#contact"
            className="font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
            data-design-text-token="label-lg"
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#global"
            data-component-id="button-with-icon"
            data-component-type="button"
            data-component-variant="with-icon"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-dark-navy text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-primary-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              location_on
            </span>
            <span data-design-text-token="label-lg">Find Your Local Contact</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-primary-40 bg-primary-blue text-pure-white hover:bg-primary-40 transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:hidden bg-primary-40 border-t border-primary-30 px-5 py-4`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
          {mobileNavLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 font-label text-label-lg text-pure-white border-b border-primary-30"
              data-design-text-token="label-lg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#global"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-dark-navy text-pure-white font-label text-label-lg"
            data-design-text-token="label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              location_on
            </span>
            <span>Find Your Local Contact</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
