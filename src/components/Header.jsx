import { useState } from 'react';
import { mobileNavLinks, navDropdowns } from '../data/medcoreData';

function getChildItems(item) {
  return item.subitem ?? item.subitems ?? item.inneritem ?? item.inneritems ?? [];
}

const FLYOUT_LEVELS = [
  {
    wrapper: 'relative group/submenu',
    chevron: 'material-symbols-outlined text-body-md text-text-grey group-hover/submenu:text-dark-navy shrink-0',
    panel:
      'invisible opacity-0 pointer-events-none group-hover/submenu:visible group-hover/submenu:opacity-100 group-hover/submenu:pointer-events-auto group-focus-within/submenu:visible group-focus-within/submenu:opacity-100 group-focus-within/submenu:pointer-events-auto transition-opacity duration-state-change absolute left-full -top-2 pl-1.5 w-72 z-50',
  },
  {
    wrapper: 'relative group/innermenu',
    chevron: 'material-symbols-outlined text-body-md text-text-grey group-hover/innermenu:text-dark-navy shrink-0',
    panel:
      'invisible opacity-0 pointer-events-none group-hover/innermenu:visible group-hover/innermenu:opacity-100 group-hover/innermenu:pointer-events-auto group-focus-within/innermenu:visible group-focus-within/innermenu:opacity-100 group-focus-within/innermenu:pointer-events-auto transition-opacity duration-state-change absolute left-full -top-2 pl-1.5 w-64 z-50',
  },
];

function DesktopDropdownItem({ item, depth = 0 }) {
  const children = getChildItems(item);
  const level = FLYOUT_LEVELS[depth];

  if (children.length === 0 || !level) {
    return (
      <a
        href={item.href}
        className="block px-4 py-2.5 font-body text-body-md text-text-dark hover:bg-light-background hover:text-dark-navy transition-colors duration-state-change leading-snug"
        data-design-text-token="body-md"
      >
        {item.label}
      </a>
    );
  }

  return (
    <div className={level.wrapper}>
      <a
        href={item.href}
        aria-haspopup="true"
        className="flex items-center justify-between gap-2 px-4 py-2.5 font-body text-body-md text-text-dark hover:bg-light-background hover:text-dark-navy transition-colors duration-state-change leading-snug"
        data-design-text-token="body-md"
      >
        <span>{item.label}</span>
        <span className={level.chevron} aria-hidden="true">
          chevron_right
        </span>
      </a>
      <div className={level.panel}>
        <div className="bg-pure-white text-text-dark border border-light-outline rounded-md py-2 shadow-md">
          {children.map((child) => (
            <DesktopDropdownItem key={child.label} item={child} depth={depth + 1} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);

  const dropdownByLabel = Object.fromEntries(navDropdowns.map((d) => [d.label, d]));

  const toggleMobileDropdown = (label) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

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
            <div key={dropdown.label} className="relative group/menu">
              <a
                href={dropdown.href}
                aria-haspopup="true"
                className="inline-flex items-center gap-1 font-label text-label-lg text-pure-white hover:text-primary-90 transition-colors duration-state-change py-2"
                data-design-text-token="label-lg"
              >
                <span>{dropdown.label}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  expand_more
                </span>
              </a>
              <div
                className={`invisible opacity-0 pointer-events-none group-hover/menu:visible group-hover/menu:opacity-100 group-hover/menu:pointer-events-auto group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-focus-within/menu:pointer-events-auto transition-opacity duration-state-change absolute left-0 top-full pt-2 ${dropdown.widthClass} z-50`}
              >
                <div className="bg-pure-white text-text-dark border border-light-outline rounded-md py-2 shadow-sm">
                  {dropdown.items.map((item) => (
                    <DesktopDropdownItem key={item.label} item={item} />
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
          {mobileNavLinks.map((link) => {
            const dropdown = dropdownByLabel[link.label];
            const isOpen = openMobileDropdown === link.label;

            if (!dropdown) {
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 font-label text-label-lg text-pure-white border-b border-primary-30"
                  data-design-text-token="label-lg"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <div key={link.label} className="border-b border-primary-30">
                <div className="flex items-center justify-between">
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex-1 py-2.5 font-label text-label-lg text-pure-white"
                    data-design-text-token="label-lg"
                  >
                    {link.label}
                  </a>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${link.label} submenu`}
                    onClick={() => toggleMobileDropdown(link.label)}
                    className="p-2 text-pure-white hover:text-primary-90 transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                </div>
                {isOpen && (
                  <div className="pb-2 pl-4 flex flex-col gap-1">
                    {dropdown.items.map((item) => {
                      const subitems = getChildItems(item);
                      return (
                        <div key={item.label} className="flex flex-col">
                          <a
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="py-1.5 font-body text-body-md text-primary-95 hover:text-pure-white"
                            data-design-text-token="body-md"
                          >
                            {item.label}
                          </a>
                          {subitems.length > 0 && (
                            <div className="pl-4 flex flex-col border-l border-primary-30">
                              {subitems.map((sub) => {
                                const inneritems = getChildItems(sub);
                                return (
                                  <div key={sub.label} className="flex flex-col">
                                    <a
                                      href={sub.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="py-1 font-body text-body-md text-primary-90 hover:text-pure-white"
                                      data-design-text-token="body-md"
                                    >
                                      {sub.label}
                                    </a>
                                    {inneritems.length > 0 && (
                                      <div className="pl-4 flex flex-col border-l border-primary-30">
                                        {inneritems.map((inner) => (
                                          <a
                                            key={inner.label}
                                            href={inner.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="py-1 font-body text-body-md text-primary-90/90 hover:text-pure-white"
                                            data-design-text-token="body-md"
                                          >
                                            {inner.label}
                                          </a>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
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
