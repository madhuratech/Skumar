import { newsArticles } from '../data/medcoreData';

export default function NewsSection() {
  return (
    <section id="resources" className="bg-light-background py-16 lg:py-section-lg border-t border-light-outline">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-2 max-w-2xl mb-10">
          <span
            className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
            data-design-text-token="label-lg"
          >
            Insights &amp; Announcements
          </span>
          <h2
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
            data-design-text-token="headline-lg"
          >
            Latest News and Updates
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {newsArticles.map((article) => (
            <article
              key={article.title}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="bg-pure-white border border-light-outline rounded-md overflow-hidden flex flex-col justify-between transition-transform duration-state-change hover:-translate-y-1 h-full"
            >
              <div>
                <div className="h-48 overflow-hidden border-b border-light-outline">
                  <img src={article.imageSrc} alt={article.imageAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="font-mono text-mono-md text-text-grey" data-design-text-token="mono-md">
                    {article.date}
                  </span>
                  <h3 className="font-title text-title-lg text-text-dark" data-design-text-token="title-lg">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                    {article.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-label text-label-lg text-dark-navy hover:text-primary-40 transition-colors duration-state-change"
                  data-design-text-token="label-lg"
                >
                  <span>Read More</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
