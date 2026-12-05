import { solutions } from '../data/medcoreData';

export default function SolutionsSection() {
  return (
    <section id="solutions" className="bg-pure-white py-16 lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-2 max-w-2xl mb-10">
          <span
            className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
            data-design-text-token="label-lg"
          >
            Integrated Systems
          </span>
          <h2
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
            data-design-text-token="headline-lg"
          >
            Our Solutions
          </h2>
          <p className="font-body text-body-md text-text-grey text-pretty" data-design-text-token="body-md">
            Turnkey pipeline engineering tailored to acute care hospitals, surgical suites, and analytical
            laboratories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {solutions.map((solution) => (
            <a
              key={solution.title}
              href="#contact"
              className="group bg-pure-white border border-light-outline rounded-md overflow-hidden flex flex-col transition-colors duration-state-change hover:border-primary-40 h-full"
            >
              <div className="h-48 overflow-hidden bg-light-background border-b border-light-outline">
                <img
                  src={solution.imageSrc}
                  alt={solution.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-carousel-transition group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex flex-col gap-2 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <h3 className="font-title text-title-lg text-dark-navy" data-design-text-token="title-lg">
                    {solution.title}
                  </h3>
                  <p className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                    {solution.description}
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-1 font-label text-label-lg text-primary-40 pt-3"
                  data-design-text-token="label-lg"
                >
                  <span>View Solution</span>
                  <span
                    className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
