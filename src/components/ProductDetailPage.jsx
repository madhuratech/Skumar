import { useEffect, useState } from 'react';
import { getProductBySlug, getProductsByCategory } from '../data/productsCatalog';

export default function ProductDetailPage({ slug, onNavigate }) {
  const product = getProductBySlug(slug);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <section className="bg-light-background py-24 px-5 lg:px-8">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <h1 className="font-headline text-headline-lg text-dark-navy">Product Not Found</h1>
          <p className="font-body text-body-md text-text-grey">
            The requested product page could not be located in the S-Kumar catalog.
          </p>
          <a
            href="#/products"
            onClick={(e) => onNavigate('#/products', e)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-lg hover:bg-primary-40 transition-colors duration-state-change"
          >
            Browse All Products
          </a>
        </div>
      </section>
    );
  }

  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [{ src: product.primaryImage, caption: product.name }];
  const activeImage = gallery[selectedImageIdx] ?? gallery[0];
  const relatedProducts = getProductsByCategory(product.categorySlug).filter((p) => p.slug !== product.slug);

  return (
    <div className="bg-pure-white">
      {/* Full-Bleed Blended Hero Banner with Layered Blue Waves */}
      <section className="relative overflow-hidden bg-[#002B49] text-pure-white min-h-[420px] lg:min-h-[480px] flex items-center">
        {/* Right-side Blended Product Image Backdrop (Uniform Bounding Box) */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[56%] bg-gradient-to-l from-[#FFFFFF] via-[#F4F8FC] via-65% to-[#002B49] flex items-center justify-end pr-6 lg:pr-14 pb-10 pointer-events-none">
          <div className="w-[300px] sm:w-[360px] lg:w-[420px] h-[240px] sm:h-[280px] lg:h-[320px] flex items-center justify-center relative z-[5]">
            <img
              src={activeImage.src}
              alt={activeImage.caption || product.name}
              className="max-h-full max-w-full w-auto h-auto object-contain opacity-100 drop-shadow-xl"
            />
          </div>
        </div>

        {/* Left-to-Right Deep Navy Gradient Overlay (Fades cleanly before product image) */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#002642] from-25% via-[#003E68]/95 via-42% to-transparent to-58% pointer-events-none"
          aria-hidden="true"
        />

        {/* Hero Text Content */}
        <div className="max-w-7xl w-full mx-auto px-5 lg:px-8 pt-12 pb-20 lg:pt-14 lg:pb-24 relative z-10">
          <div className="max-w-xl flex flex-col gap-5">
            {/* Inline Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 font-label text-label-sm text-white/80">
              <a href="#home" onClick={(e) => onNavigate('#home', e)} className="hover:text-pure-white transition-colors">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <a
                href="#/products"
                onClick={(e) => onNavigate('#/products', e)}
                className="hover:text-pure-white transition-colors"
              >
                Products
              </a>
              <span aria-hidden="true">&gt;</span>
              <a
                href={`#/category/${product.categorySlug}`}
                onClick={(e) => onNavigate(`#/category/${product.categorySlug}`, e)}
                className="hover:text-pure-white transition-colors"
              >
                {product.categoryName}
              </a>
            </div>

            {/* Display Title */}
            <h1
              className="font-display text-headline-lg-mobile lg:text-[44px] lg:leading-[1.15] text-pure-white text-balance"
              data-design-text-token="headline-lg"
            >
              {product.name}
            </h1>

            {/* Short Blue Accent Bar */}
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />

            {/* Description */}
            <p className="font-body text-body-lg text-white/90 text-pretty leading-relaxed">
              {product.shortDescription}
            </p>

            {/* 3 Icon Highlights */}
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

        {/* Layered Translucent Blue + White Bottom Waves */}
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-14 lg:h-20 pointer-events-none z-10"
          aria-hidden="true"
        >
          <path
            d="M0,18 C360,88 860,12 1440,56 L1440,90 L0,90 Z"
            fill="rgba(0, 123, 195, 0.45)"
          />
          <path
            d="M0,45 C420,95 960,18 1440,62 L1440,90 L0,90 Z"
            fill="rgba(56, 189, 248, 0.35)"
          />
          <path
            d="M0,62 C440,92 980,28 1440,70 L1440,90 L0,90 Z"
            fill="#FFFFFF"
          />
        </svg>
      </section>

      {/* Product Overview, Gallery Strip & Actions */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 mb-10 border-b border-light-outline">
          <div className="max-w-3xl flex flex-col gap-3">
            <span className="font-mono text-mono-md text-primary-40 uppercase tracking-wider">
              {product.series}
            </span>
            <p className="font-body text-body-lg text-text-dark leading-relaxed">{product.overview}</p>
            {product.standards && product.standards.length > 0 && (
              <p className="font-label text-label-md text-text-grey">
                <span className="text-dark-navy font-bold uppercase tracking-wider mr-2">Compliance:</span>
                {product.standards.join('  ·  ')}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => onNavigate('#contact', e)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-lg hover:bg-primary-40 transition-colors"
            >
              <span>Request Quote</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            {product.pdfUrl && (
              <a
                href={product.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-pure-white border border-light-outline text-dark-navy font-label text-label-lg hover:border-primary-blue hover:bg-light-background transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  picture_as_pdf
                </span>
                <span>Technical Datasheet</span>
              </a>
            )}
          </div>
        </div>

        {/* Optional Multi-Image Variant Switcher */}
        {gallery.length > 1 && (
          <div className="mb-12">
            <span className="block font-label text-label-sm text-text-grey uppercase tracking-wider mb-3">
              Product Variants &amp; Views
            </span>
            <div className="flex flex-wrap gap-3">
              {gallery.map((img, idx) => (
                <button
                  key={img.src + idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md border bg-pure-white transition-all ${
                    idx === selectedImageIdx
                      ? 'border-primary-blue ring-2 ring-primary-blue/20'
                      : 'border-light-outline hover:border-primary-40'
                  }`}
                >
                  <img src={img.src} alt="" className="h-10 w-10 object-contain" />
                  <span className="font-label text-label-sm text-text-dark">{img.caption}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Minimal Features & Technical Specifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Key Features */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-dark-navy pb-3 border-b border-light-outline">
              Key Features
            </h2>
            <ul className="divide-y divide-light-outline">
              {product.features.map((feat, idx) => (
                <li key={idx} className="py-3.5 flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-[18px] text-primary-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check
                  </span>
                  <span className="font-body text-body-md text-text-dark leading-relaxed">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specifications */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-dark-navy pb-3 border-b border-light-outline">
              Technical Specifications
            </h2>
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-light-outline">
                {product.specifications.map((spec) => (
                  <tr key={spec.label}>
                    <th className="py-3.5 pr-6 font-label text-label-lg text-dark-navy w-2/5 align-top">
                      {spec.label}
                    </th>
                    <td className="py-3.5 font-body text-body-md text-text-grey">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-light-background border-t border-light-outline py-14">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-headline text-headline-md text-dark-navy">More in {product.categoryName}</h2>
              <a
                href={`#/category/${product.categorySlug}`}
                onClick={(e) => onNavigate(`#/category/${product.categorySlug}`, e)}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary-40 hover:text-dark-navy transition-colors"
              >
                <span>View All</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.slice(0, 3).map((rel) => (
                <article
                  key={rel.slug}
                  className="group bg-pure-white border border-light-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary-40 transition-colors"
                >
                  <div>
                    <a
                      href={`#/product/${rel.slug}`}
                      onClick={(e) => onNavigate(`#/product/${rel.slug}`, e)}
                      className="block h-48 bg-light-surface p-5 flex items-center justify-center border-b border-light-outline"
                    >
                      <img
                        src={rel.primaryImage}
                        alt={rel.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-carousel-transition group-hover:scale-105"
                      />
                    </a>
                    <div className="p-5 flex flex-col gap-1.5">
                      <span className="font-mono text-mono-md text-primary-40">{rel.series}</span>
                      <h3 className="font-title text-title-md text-text-dark">{rel.name}</h3>
                      <p className="font-body text-body-md text-text-grey line-clamp-2">{rel.shortDescription}</p>
                    </div>
                  </div>
                  <footer className="px-5 py-3.5 border-t border-light-outline">
                    <a
                      href={`#/product/${rel.slug}`}
                      onClick={(e) => onNavigate(`#/product/${rel.slug}`, e)}
                      className="inline-flex items-center gap-1.5 font-label text-label-lg text-dark-navy hover:text-primary-40"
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
          </div>
        </section>
      )}
    </div>
  );
}
