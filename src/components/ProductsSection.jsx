import { products } from '../data/medcoreData';

export default function ProductsSection() {
  return (
    <section id="products" className="bg-light-background py-16 lg:py-section-lg border-y border-light-outline">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span
              className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
              data-design-text-token="label-lg"
            >
              Core Equipment
            </span>
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
              data-design-text-token="headline-lg"
            >
              Our Products
            </h2>
            <p className="font-body text-body-md text-text-dark text-pretty" data-design-text-token="body-md">
              Precision-manufactured source, control, and terminal hardware designed for uninterrupted clinical
              performance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {products.map((product) => (
            <article
              key={product.series}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="group bg-pure-white border border-light-outline rounded-md overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-primary-40 h-full"
            >
              <div>
                <div className="h-56 bg-light-surface overflow-hidden border-b border-light-outline">
                  <img
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-carousel-transition group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-mono text-mono-md text-primary-40" data-design-text-token="mono-md">
                    {product.series}
                  </span>
                  <h3 className="font-title text-title-lg text-text-dark" data-design-text-token="title-lg">
                    {product.title}
                  </h3>
                  <p className="font-body text-body-md text-text-grey text-pretty" data-design-text-token="body-md">
                    {product.description}
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-dark-navy hover:text-primary-40 transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-lg">Explore Product</span>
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
  );
}
