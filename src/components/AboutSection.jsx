import { aboutStats } from '../data/medcoreData';

export default function AboutSection() {
  return (
    <section id="about" className="bg-pure-white py-16 lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span
              className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
              data-design-text-token="label-lg"
            >
              About S-Kumar Medical
            </span>
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
              data-design-text-token="headline-lg"
            >
              Engineering Life-Supporting Gas Infrastructure Since 1988
            </h2>
            <p className="font-body text-body-lg text-text-grey text-pretty" data-design-text-token="body-lg">
              For nearly four decades, hospitals and healthcare institutions have trusted S-Kumar Engineering Works for
              precision-manufactured medical gas pipeline systems, source manifolds, and continuous clinical uptime.
            </p>
            <p className="font-body text-body-md text-text-grey text-pretty" data-design-text-token="body-md">
              From cylinder manifolds and automatic changeover stations to DIN/BS/JIS terminal outlets, bed head panels,
              and OT pendants, our ISO 13485 &amp; ISO 9001 certified systems uphold strict ISO 7396-1, HTM 02-01, and
              NFPA 99 safety standards.
            </p>

            <div className="grid grid-cols-3 gap-4 py-5 border-y border-light-outline my-2">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span
                    className="font-headline text-headline-md text-dark-navy tabular-nums"
                    data-design-text-token="headline-md"
                  >
                    {stat.value}
                  </span>
                  <span className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-primary-40"
              >
                <span data-design-text-token="label-lg">Read More</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-light-outline bg-light-background p-6 flex items-center justify-center">
              <img
                src="/assets/products/SINGLE ARM ANESTHESIA PENDANT.jpeg"
                alt="S-Kumar Medical Single Arm Anesthesia Pendant and OT Equipment"
                className="w-full h-72 lg:h-[380px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
