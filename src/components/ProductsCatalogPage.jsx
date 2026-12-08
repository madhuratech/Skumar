import { useEffect } from 'react';
import { catalogProducts, getCategoryBySlug, productCategories } from '../data/productsCatalog';

export default function ProductsCatalogPage({ categorySlug, onNavigate }) {
  const activeCategory = categorySlug ? getCategoryBySlug(categorySlug) : null;
  const filteredProducts = activeCategory
    ? catalogProducts.filter((p) => p.categorySlug === activeCategory.slug)
    : catalogProducts;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categorySlug]);

  return (
    <div className="bg-light-background min-h-[70vh]">
      {/* Full-Bleed Blended Hero Banner with Layered Blue Waves */}
      <section className="relative overflow-hidden bg-[#002B49] text-pure-white min-h-[400px] lg:min-h-[460px] flex items-center">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[56%] bg-gradient-to-l from-[#FFFFFF] via-[#F4F8FC] via-65% to-[#002B49] flex items-center justify-end pr-6 lg:pr-14 pb-10 pointer-events-none">
          <div className="w-[300px] sm:w-[360px] lg:w-[420px] h-[240px] sm:h-[280px] lg:h-[320px] flex items-center justify-center relative z-[5]">
            <img
              src="/assets/products/SEMI AUTOMATIC CONTROL PANEL BOARD.png"
              alt="S-Kumar Medical Gas Pipeline Systems"
              className="max-h-full max-w-full w-auto h-auto object-contain opacity-100 drop-shadow-xl"
            />
          </div>
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#002642] from-25% via-[#003E68]/95 via-42% to-transparent to-58% pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl w-full mx-auto px-5 lg:px-8 pt-12 pb-20 lg:pt-14 lg:pb-24 relative z-10">
          <div className="max-w-xl flex flex-col gap-5">
            <div className="flex items-center gap-2 font-label text-label-sm text-white/80">
              <a href="#home" onClick={(e) => onNavigate('#home', e)} className="hover:text-pure-white">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <a href="#/products" onClick={(e) => onNavigate('#/products', e)} className="hover:text-pure-white">
                Products
              </a>
              {activeCategory && (
                <>
                  <span aria-hidden="true">&gt;</span>
                  <span className="text-pure-white">{activeCategory.name}</span>
                </>
              )}
            </div>

            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              {activeCategory ? activeCategory.name : 'Our Products'}
            </h1>

            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />

            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              {activeCategory
                ? activeCategory.description
                : 'A comprehensive range of medical, laboratory, and vacuum systems engineered for safety, reliability, and long-term performance.'}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-2.5 pr-6 border-r border-white/25">
                <span className="material-symbols-outlined text-[24px] text-white/90" aria-hidden="true">
                  verified_user
                </span>
                <div className="flex flex-col leading-tight font-label text-label-sm text-white/90">
                  <span>Certified</span>
                  <span>Quality</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5 pr-6 border-r border-white/25">
                <span className="material-symbols-outlined text-[24px] text-white/90" aria-hidden="true">
                  settings
                </span>
                <div className="flex flex-col leading-tight font-label text-label-sm text-white/90">
                  <span>Reliable</span>
                  <span>Performance</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[24px] text-white/90" aria-hidden="true">
                  layers
                </span>
                <div className="flex flex-col leading-tight font-label text-label-sm text-white/90">
                  <span>Complete</span>
                  <span>Solutions</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-14 lg:h-20 pointer-events-none z-10"
          aria-hidden="true"
        >
          <path d="M0,18 C360,88 860,12 1440,56 L1440,90 L0,90 Z" fill="rgba(0, 123, 195, 0.45)" />
          <path d="M0,45 C420,95 960,18 1440,62 L1440,90 L0,90 Z" fill="rgba(56, 189, 248, 0.35)" />
          <path d="M0,62 C440,92 980,28 1440,70 L1440,90 L0,90 Z" fill="#FFFFFF" />
        </svg>
      </section>

      {/* Category Filter Tabs */}
      <div className="bg-pure-white border-b border-light-outline sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <a
            href="#/products"
            onClick={(e) => onNavigate('#/products', e)}
            className={`shrink-0 px-4 py-2 rounded-md font-label text-label-md transition-colors ${
              !activeCategory
                ? 'bg-primary-blue text-pure-white'
                : 'bg-light-background text-text-dark hover:bg-primary-95'
            }`}
          >
            All Products ({catalogProducts.length})
          </a>
          {productCategories.map((cat) => (
            <a
              key={cat.slug}
              href={`#/category/${cat.slug}`}
              onClick={(e) => onNavigate(`#/category/${cat.slug}`, e)}
              className={`shrink-0 px-4 py-2 rounded-md font-label text-label-md transition-colors ${
                activeCategory?.slug === cat.slug
                  ? 'bg-primary-blue text-pure-white'
                  : 'bg-light-background text-text-dark hover:bg-primary-95'
              }`}
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className="group bg-pure-white border border-light-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary-40 transition-colors"
            >
              <div>
                <a
                  href={`#/product/${product.slug}`}
                  onClick={(e) => onNavigate(`#/product/${product.slug}`, e)}
                  className="block h-56 bg-light-surface p-5 flex items-center justify-center border-b border-light-outline overflow-hidden"
                >
                  <img
                    src={product.primaryImage}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-carousel-transition group-hover:scale-105"
                  />
                </a>
                <div className="p-6 flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-md text-primary-40">{product.series}</span>
                    <span className="font-label text-label-sm text-text-grey uppercase">{product.categoryName}</span>
                  </div>
                  <h2 className="font-title text-title-lg text-text-dark">{product.name}</h2>
                  <p className="font-body text-body-md text-text-grey line-clamp-3">{product.shortDescription}</p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline flex items-center justify-between gap-2">
                <a
                  href={`#/product/${product.slug}`}
                  onClick={(e) => onNavigate(`#/product/${product.slug}`, e)}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-dark-navy hover:text-primary-40 transition-colors"
                >
                  <span>Explore Product</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
