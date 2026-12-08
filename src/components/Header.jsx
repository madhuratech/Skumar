import { useState } from 'react';
import { mobileNavLinks, navDropdowns } from '../data/medcoreData';
import SkumarLogo from './SkumarLogo';

function getChildItems(item) {
  return item.subitem ?? item.subitems ?? item.inneritem ?? item.inneritems ?? [];
}

function ProductsDropdownPanel({ dropdown, onNavigate, onClose }) {
  const categories = dropdown.items;
  const [activeCatIdx, setActiveCatIdx] = useState(0);

  const activeCategory = categories[activeCatIdx] || categories[0];
  const products = getChildItems(activeCategory);

  const handleLink = (href, e) => {
    if (onClose) onClose();
    if (onNavigate) onNavigate(href, e);
  };

  return (
    <div className="bg-pure-white text-text-dark border border-light-outline rounded-lg shadow-2xl overflow-hidden w-[600px] max-w-[92vw]">
      <div className="grid grid-cols-12 min-h-[260px]">
        {/* Left Column: Categories */}
        <div className="col-span-5 bg-light-background/90 border-r border-light-outline py-2.5 flex flex-col">
          {categories.map((cat, idx) => {
            const isActive = idx === activeCatIdx;
            return (
              <a
                key={cat.label}
                href={cat.href}
                onMouseEnter={() => setActiveCatIdx(idx)}
                onFocus={() => setActiveCatIdx(idx)}
                onClick={(e) => handleLink(cat.href, e)}
                className={`flex items-center justify-between px-4 py-2.5 font-label text-label-md transition-colors border-l-[3px] ${
                  isActive
                    ? 'border-primary-blue bg-pure-white text-primary-blue font-bold'
                    : 'border-transparent text-text-dark hover:bg-pure-white/70 hover:text-primary-40'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    isActive ? 'text-primary-blue' : 'text-text-grey/60'
                  }`}
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </a>
            );
          })}
        </div>

        {/* Right Column: Products & Sub-variants */}
        <div className="col-span-7 bg-pure-white py-2.5 px-3 flex flex-col gap-0.5">
          {products.map((prod) => {
            const subVariants = getChildItems(prod);
            return (
              <div key={prod.label} className="flex flex-col">
                <a
                  href={prod.href}
                  onClick={(e) => handleLink(prod.href, e)}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-md font-body text-body-md text-text-dark hover:bg-light-background hover:text-primary-blue transition-colors leading-snug"
                >
                  <span className={subVariants.length > 0 ? 'font-bold text-dark-navy' : ''}>{prod.label}</span>
                  {subVariants.length === 0 && (
                    <span
                      className="material-symbols-outlined text-[16px] text-text-grey/50 shrink-0"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  )}
                </a>
                {subVariants.length > 0 && (
                  <div className="ml-3 pl-3 mb-1.5 border-l border-light-outline flex flex-col gap-0.5">
                    {subVariants.map((variant) => (
                      <a
                        key={variant.label}
                        href={variant.href}
                        onClick={(e) => handleLink(variant.href, e)}
                        className="px-2.5 py-1.5 rounded font-body text-body-sm text-text-grey hover:bg-light-background hover:text-primary-blue transition-colors"
                      >
                        {variant.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Header({ currentPath = '/', onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);

  const dropdownByLabel = Object.fromEntries(navDropdowns.map((d) => [d.label, d]));

  const toggleMobileDropdown = (label) => {
    setOpenMobileDropdown((prev) => (prev === label ? null : label));
  };

  const handleLinkClick = (href, e) => {
    setMobileMenuOpen(false);
    setOpenDesktopMenu(null);
    if (onNavigate) {
      onNavigate(href, e);
    }
  };

  const isRouteActive = (target) => {
    if (target === '/' || target === '#home') return currentPath === '/';
    const norm = target.replace(/^#/, '');
    if (norm === '/products') {
      return currentPath === '/products' || currentPath.startsWith('/category/') || currentPath.startsWith('/product/');
    }
    return currentPath === norm;
  };

  return (
    <header className="sticky top-0 z-50 bg-pure-white/95 backdrop-blur-md border-b border-light-outline shadow-[0_2px_12px_rgba(0,40,69,0.06)]">
      {/* Main Corporate Navbar */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* S-Kumar Medical Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          aria-label="S-Kumar Medical Home"
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue rounded"
        >
          <SkumarLogo variant="header" />
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
          <a
            href="/"
            onClick={(e) => handleLinkClick('/', e)}
            className={`relative px-3.5 py-2 rounded-md font-label text-label-md transition-colors duration-state-change ${
              isRouteActive('/')
                ? 'text-primary-blue bg-light-background font-bold'
                : 'text-text-dark hover:text-primary-blue hover:bg-light-background/70'
            }`}
          >
            Home
          </a>
          <a
            href="/about"
            onClick={(e) => handleLinkClick('/about', e)}
            className={`relative px-3.5 py-2 rounded-md font-label text-label-md transition-colors duration-state-change ${
              isRouteActive('/about')
                ? 'text-primary-blue bg-light-background font-bold'
                : 'text-text-dark hover:text-primary-blue hover:bg-light-background/70'
            }`}
          >
            About Us
          </a>

          {navDropdowns.map((dropdown) => {
            const isProducts = dropdown.label === 'Products';
            const isOpen = openDesktopMenu === dropdown.label;
            const active = isRouteActive(dropdown.href);

            return (
              <div
                key={dropdown.label}
                className="relative"
                onMouseEnter={() => setOpenDesktopMenu(dropdown.label)}
                onMouseLeave={() => setOpenDesktopMenu(null)}
              >
                <a
                  href={dropdown.href.replace(/^#/, '')}
                  onClick={(e) => handleLinkClick(dropdown.href, e)}
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  className={`relative inline-flex items-center gap-1 px-3.5 py-2 rounded-md font-label text-label-md transition-colors duration-state-change ${
                    active
                      ? 'text-primary-blue bg-light-background font-bold'
                      : 'text-text-dark hover:text-primary-blue hover:bg-light-background/70'
                  }`}
                >
                  <span>{dropdown.label}</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    expand_more
                  </span>
                </a>

                <div
                  className={`transition-all duration-state-change absolute ${
                    isProducts ? '-left-16 pt-3' : 'left-0 pt-3'
                  } top-full z-50 ${
                    isOpen
                      ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                      : 'invisible opacity-0 -translate-y-1 pointer-events-none'
                  }`}
                >
                  {isProducts ? (
                    <ProductsDropdownPanel
                      dropdown={dropdown}
                      onNavigate={onNavigate}
                      onClose={() => setOpenDesktopMenu(null)}
                    />
                  ) : (
                    <div
                      className={`bg-pure-white text-text-dark border border-light-outline rounded-lg py-2 shadow-2xl ${dropdown.widthClass}`}
                    >
                      {dropdown.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href.replace(/^#/, '')}
                          onClick={(e) => handleLinkClick(item.href, e)}
                          className="block px-4 py-2.5 font-body text-body-md text-text-dark hover:bg-light-background hover:text-primary-blue transition-colors duration-state-change"
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <a
            href="/resources"
            onClick={(e) => handleLinkClick('/resources', e)}
            className={`relative px-3.5 py-2 rounded-md font-label text-label-md transition-colors duration-state-change ${
              isRouteActive('/resources')
                ? 'text-primary-blue bg-light-background font-bold'
                : 'text-text-dark hover:text-primary-blue hover:bg-light-background/70'
            }`}
          >
            Resources
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick('/contact', e)}
            className={`relative px-3.5 py-2 rounded-md font-label text-label-md transition-colors duration-state-change ${
              isRouteActive('/contact')
                ? 'text-primary-blue bg-light-background font-bold'
                : 'text-text-dark hover:text-primary-blue hover:bg-light-background/70'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick('/contact', e)}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-primary-blue text-pure-white font-label text-label-md shadow-sm transition-colors duration-state-change hover:bg-dark-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              request_quote
            </span>
            <span>Get a Quote</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline bg-light-background text-dark-navy hover:bg-primary-95 transition-colors duration-state-change"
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
        className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:hidden bg-pure-white border-t border-light-outline px-5 py-4 max-h-[80vh] overflow-y-auto`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {mobileNavLinks.map((link) => {
            const dropdown = dropdownByLabel[link.label];
            const isOpen = openMobileDropdown === link.label;

            if (!dropdown) {
              return (
                <a
                  key={link.label}
                  href={link.href.replace(/^#/, '') || '/'}
                  onClick={(e) => handleLinkClick(link.href, e)}
                  className="py-2.5 font-label text-label-lg text-text-dark border-b border-light-outline"
                >
                  {link.label}
                </a>
              );
            }

            return (
              <div key={link.label} className="border-b border-light-outline">
                <div className="flex items-center justify-between">
                  <a
                    href={link.href.replace(/^#/, '')}
                    onClick={(e) => handleLinkClick(link.href, e)}
                    className="flex-1 py-2.5 font-label text-label-lg text-text-dark"
                  >
                    {link.label}
                  </a>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${link.label} submenu`}
                    onClick={() => toggleMobileDropdown(link.label)}
                    className="p-2 text-text-grey hover:text-primary-blue transition-colors"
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
                            href={item.href.replace(/^#/, '')}
                            onClick={(e) => handleLinkClick(item.href, e)}
                            className="py-1.5 font-body text-body-md text-dark-navy font-medium"
                          >
                            {item.label}
                          </a>
                          {subitems.length > 0 && (
                            <div className="pl-4 flex flex-col border-l border-light-outline">
                              {subitems.map((sub) => {
                                const inneritems = getChildItems(sub);
                                return (
                                  <div key={sub.label} className="flex flex-col">
                                    <a
                                      href={sub.href.replace(/^#/, '')}
                                      onClick={(e) => handleLinkClick(sub.href, e)}
                                      className="py-1 font-body text-body-md text-text-grey hover:text-primary-blue"
                                    >
                                      {sub.label}
                                    </a>
                                    {inneritems.length > 0 && (
                                      <div className="pl-4 flex flex-col border-l border-light-outline">
                                        {inneritems.map((inner) => (
                                          <a
                                            key={inner.label}
                                            href={inner.href.replace(/^#/, '')}
                                            onClick={(e) => handleLinkClick(inner.href, e)}
                                            className="py-1 font-body text-body-sm text-text-grey hover:text-primary-blue"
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
            href="/contact"
            onClick={(e) => handleLinkClick('/contact', e)}
            className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary-blue text-pure-white font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              request_quote
            </span>
            <span>Get a Quote</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
