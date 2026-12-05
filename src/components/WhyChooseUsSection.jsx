import { whyChooseUsItems } from '../data/medcoreData';

export default function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-light-background py-16 lg:py-section-lg border-y border-light-outline">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col gap-2 max-w-2xl mb-10">
          <span
            className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
            data-design-text-token="label-lg"
          >
            The MedCore Standard
          </span>
          <h2
            className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
            data-design-text-token="headline-lg"
          >
            Why Choose Us
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {whyChooseUsItems.map((item) => (
            <div
              key={item.title}
              className="bg-pure-white border border-light-outline rounded-md p-6 flex flex-col gap-3 h-full"
            >
              <div className="w-12 h-12 rounded bg-primary-95 text-dark-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-dark-navy" data-design-text-token="title-lg">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
