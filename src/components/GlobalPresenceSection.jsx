export default function GlobalPresenceSection() {
  return (
    <section id="global" className="bg-pure-white py-16 lg:py-section-lg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span
              className="font-label text-label-lg text-primary-40 uppercase tracking-wider"
              data-design-text-token="label-lg"
            >
              International Network
            </span>
            <h2
              className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
              data-design-text-token="headline-lg"
            >
              Our Global Presence
            </h2>
            <p className="font-body text-body-lg text-text-grey text-pretty" data-design-text-token="body-lg">
              With manufacturing hubs in Europe and North America and authorized distribution across 95+ countries,
              MedCore delivers localized engineering expertise wherever critical care is built.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="border-l-2 border-primary-blue pl-4 flex flex-col">
                <span className="font-title text-title-lg text-dark-navy tabular-nums" data-design-text-token="title-lg">
                  18 Regional Hubs
                </span>
                <span className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                  Direct engineering offices
                </span>
              </div>
              <div className="border-l-2 border-primary-blue pl-4 flex flex-col">
                <span className="font-title text-title-lg text-dark-navy tabular-nums" data-design-text-token="title-lg">
                  24/7 Dispatch
                </span>
                <span className="font-body text-body-md text-text-grey" data-design-text-token="body-md">
                  Certified field technicians
                </span>
              </div>
            </div>
            <div className="pt-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-primary-40"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  location_on
                </span>
                <span data-design-text-token="label-lg">Find Your Local Contact</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-lg border border-light-outline bg-pure-white p-4">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrCmr-9tax14ipx9IFBHSW50aWRtHDClN3qpkD-nCPojH6wln1LayOvc8toewAU_ec2bSuKnMDlg5WBiR5G6UGWFyP60XYU2nIKrcuehDncg9oZ_3MlA0kr2QheUCwdSdcnoW40XJghMfuzUGuMaR-eC1loJ1g4ZKOgUE-q8T4olMQxE6DK_V5ZKIfxJlSN8NLKkkc_Ygh993XV3kUtsXspeYsbXd2TiPOooBsPWu96Xgaz0f1LFk2PpoRQPGIY"
                alt="Global network map highlighting MedCore international service and distribution hubs"
                className="w-full h-72 lg:h-96 object-cover rounded"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
