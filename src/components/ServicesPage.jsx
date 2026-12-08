import { useEffect } from 'react';

const SERVICES = [
  {
    icon: 'architecture',
    title: 'MGPS Engineering & Pipeline Design',
    description:
      'Complete medical gas pipeline sizing, zone isolation planning, and OT/ICU terminal layout design aligned with ISO 7396-1 and HTM 02-01.',
  },
  {
    icon: 'build_circle',
    title: 'Preventive Maintenance & AMC',
    description:
      'Scheduled inspection, pressure calibration, O-ring/check-valve servicing, and alarm verification to ensure zero-downtime clinical safety.',
  },
  {
    icon: 'engineering',
    title: 'Installation & Commissioning',
    description:
      'On-site installation, pressure & leak testing, gas purity verification, and handover commissioning for hospitals and nursing homes.',
  },
  {
    icon: 'support_agent',
    title: 'Spares & Technical Support',
    description:
      'Rapid dispatch of genuine S-Kumar spare parts, hydrophobic bacterial filters, probes, regulators, and 24/7 engineering guidance.',
  },
];

export default function ServicesPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-pure-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#002642] via-[#00466B] to-[#0B6CA8] text-pure-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-20 lg:pt-16 lg:pb-24 relative z-10">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-2 font-label text-label-sm text-white/80">
              <a href="#home" onClick={(e) => onNavigate('#home', e)} className="hover:text-pure-white">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <span className="text-pure-white">Services</span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              Lifecycle Service &amp; Field Engineering
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />
            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              From initial hospital pipeline specification to preventive maintenance and genuine spare parts, S-Kumar
              supports uninterrupted clinical operations.
            </p>
          </div>
        </div>
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-10 lg:h-14 text-pure-white pointer-events-none"
          aria-hidden="true"
        >
          <path d="M0,25 C320,75 720,0 1440,45 L1440,70 L0,70 Z" fill="currentColor" />
        </svg>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv) => (
            <div
              key={srv.title}
              className="bg-light-background border border-light-outline rounded-lg p-8 flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-md bg-pure-white border border-light-outline flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-blue text-[26px]" aria-hidden="true">
                  {srv.icon}
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-dark-navy">{srv.title}</h2>
              <p className="font-body text-body-md text-text-grey leading-relaxed">{srv.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-dark-navy text-pure-white p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-headline text-headline-md text-pure-white">Need Service or Maintenance Support?</h3>
            <p className="font-body text-body-md text-primary-90 mt-1">
              Connect with our engineering team for AMC proposals, spares, or pipeline audits.
            </p>
          </div>
          <a
            href="#/contact"
            onClick={(e) => onNavigate('#/contact', e)}
            className="px-6 py-3 rounded bg-pure-white text-dark-navy font-label text-label-lg hover:bg-primary-95 transition-colors shrink-0"
          >
            Contact Service Team
          </a>
        </div>
      </section>
    </div>
  );
}
