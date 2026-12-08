import { useEffect } from 'react';

const STATS = [
  { value: '35+', label: 'Years of Excellence' },
  { value: '500+', label: 'Hospitals Equipped' },
  { value: '25+', label: 'Product Categories' },
  { value: 'Pan India', label: '& Export Reach' },
];

const CORE_VALUES = [
  {
    icon: 'verified',
    title: 'Uncompromising Quality',
    description:
      'Every manifold, outlet, and alarm undergoes 100% factory pressure and leak testing to meet ISO 7396-1 and HTM 02-01 benchmarks.',
  },
  {
    icon: 'lightbulb',
    title: 'Continuous Innovation',
    description:
      'Microprocessor-driven 10" HMI changeover units, Modbus RTU telemetry, and Telegram fault alerts engineered for modern hospitals.',
  },
  {
    icon: 'handshake',
    title: 'Customer-First Approach',
    description:
      'Custom-configured bed head panels, pendants, and manifolds tailored to each hospital’s architectural and clinical workflow.',
  },
  {
    icon: 'precision_manufacturing',
    title: 'Complete Precision',
    description:
      'Forged brass, medical-grade copper, and extruded aluminium components machined in-house in Coimbatore with strict tolerances.',
  },
  {
    icon: 'local_shipping',
    title: 'Timely Delivery',
    description:
      'Streamlined production and pan-India logistics ensure critical hospital commissioning timelines are consistently met.',
  },
  {
    icon: 'eco',
    title: 'Sustainable Partnerships',
    description:
      'Long-term spare parts availability, preventive maintenance support, and durable hardware built for decades of clinical service.',
  },
];

const CERTIFICATIONS = [
  {
    icon: 'verified_user',
    title: 'ISO 13485:2016',
    description: 'Medical Devices Quality Management System certified manufacturing processes.',
  },
  {
    icon: 'workspace_premium',
    title: 'CE Standard',
    description: 'Conformity with European Medical Device Directive 93/42/EEC & MDR 2017/745.',
  },
  {
    icon: 'public',
    title: 'DIN / BS / JIS Standards',
    description: 'Terminal outlets engineered to DIN 13260-2, BS 5682, and JIS T 7101 specifications.',
  },
  {
    icon: 'security',
    title: 'IS / ISO 7396-1 & HTM 02-01',
    description: 'Full compliance for central medical gas pipeline systems, AVSUs, and alarm panels.',
  },
];

export default function AboutPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-pure-white">
      {/* Dark-Blue Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#002642] via-[#00466B] to-[#0B6CA8] text-pure-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-20 lg:pt-16 lg:pb-24 relative z-10">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-2 font-label text-label-sm text-white/80">
              <a href="#home" onClick={(e) => onNavigate('#home', e)} className="hover:text-pure-white">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <span className="text-pure-white">About Us</span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              Trusted Medical Equipment
              <span className="block text-[#7DD3FC]">Manufacturer Since 1988</span>
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />
            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              Over three decades of expertise in precision medical gas pipeline manufacturing and clinical
              infrastructure across India and global healthcare markets.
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

      {/* 4-Stat Strip */}
      <section className="border-b border-light-outline bg-pure-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-headline-lg text-dark-navy">{stat.value}</span>
              <span className="font-label text-label-sm text-text-grey uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-lg border border-light-outline bg-light-background p-8 flex items-center justify-center">
              <img
                src="/assets/products/SINGLE ARM ANESTHESIA PENDANT.jpeg"
                alt="S-Kumar Medical Ceiling Supply Unit"
                className="max-h-[340px] w-auto object-contain"
              />
              <div className="absolute bottom-4 right-4 bg-dark-navy text-pure-white px-4 py-2 rounded shadow-md">
                <span className="font-display text-title-lg block leading-none">1988</span>
                <span className="font-label text-[10px] uppercase tracking-wider text-primary-90">Established</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-sm text-primary-40 uppercase tracking-[0.2em]">OUR STORY</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy">
              Built on a Foundation of Quality &amp; Trust
            </h2>
            <p className="font-body text-body-md text-text-grey leading-relaxed">
              Founded in Coimbatore, Tamil Nadu, S-Kumar Engineering Works (S-Kumar Medical) has grown into one of
              India&apos;s premier manufacturers of Medical Gas Pipeline Systems (MGPS) and critical-care hardware.
            </p>
            <p className="font-body text-body-md text-text-grey leading-relaxed">
              Our product portfolio spans upstream cylinder manifolds and 4-source HMI automatic changeover units,
              midstream zonal valve boxes and microprocessor alarms, downstream DIN/BS/JIS outlets, flowmeters,
              suction units, bed head panels, and OT/ICU ceiling pendants.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {[
                { icon: 'verified', title: 'ISO 13485 & ISO 9001 Certified', sub: 'Quality management systems' },
                { icon: 'public', title: 'Pan-India & Export Presence', sub: 'Serving hospitals nationwide' },
                { icon: 'precision_manufacturing', title: 'In-House Manufacturing', sub: 'Coimbatore facility, TN' },
                { icon: 'support_agent', title: 'Dedicated Engineering Support', sub: 'Technical & commissioning help' },
              ].map((h) => (
                <div key={h.title} className="flex items-start gap-3 p-3.5 rounded-md bg-light-background border border-light-outline">
                  <span className="material-symbols-outlined text-primary-blue text-[20px] mt-0.5" aria-hidden="true">
                    {h.icon}
                  </span>
                  <div>
                    <h3 className="font-label text-label-md font-bold text-dark-navy">{h.title}</h3>
                    <p className="font-body text-body-sm text-text-grey">{h.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light-background border-y border-light-outline py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
            <span className="font-label text-label-sm text-primary-40 uppercase tracking-[0.2em]">CORE VALUES</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy">
              What Drives Us Every Day
            </h2>
            <p className="font-body text-body-md text-text-grey">
              Our principles guide every component we machine, test, and deliver to healthcare facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-pure-white border border-light-outline rounded-md p-6 flex flex-col gap-3"
              >
                <span className="material-symbols-outlined text-primary-blue text-[26px]" aria-hidden="true">
                  {val.icon}
                </span>
                <h3 className="font-title text-title-md text-dark-navy">{val.title}</h3>
                <p className="font-body text-body-md text-text-grey leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Leadership Section */}
      <section className="bg-[#161E29] text-pure-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 bg-[#1F2937] border border-white/10 rounded-lg p-7 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-md bg-primary-blue/20 border border-primary-blue/40 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#7DD3FC]" aria-hidden="true">
                  person
                </span>
              </div>
              <div>
                <h3 className="font-title text-title-lg text-pure-white">Velusamy Sivakumar</h3>
                <p className="font-label text-label-sm text-[#7DD3FC]">Managing Director</p>
              </div>
            </div>
            <div className="divide-y divide-white/10 text-body-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-white/60">Company</span>
                <span className="text-pure-white font-medium text-right">S-Kumar Engineering Works</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-white/60">Headquarters</span>
                <span className="text-pure-white font-medium text-right">Coimbatore, Tamil Nadu</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-white/60">GST Number</span>
                <span className="text-pure-white font-mono text-right">33ATJPS4743E1ZM</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-white/60">IEC Code</span>
                <span className="text-pure-white font-mono text-right">3201013366</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-sm text-[#7DD3FC] uppercase tracking-[0.2em]">LEADERSHIP</span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white">
              Guided by Vision, Driven by Excellence
            </h2>
            <p className="font-body text-body-md text-white/80 leading-relaxed">
              Under the leadership of Managing Director <strong className="text-pure-white">Velusamy Sivakumar</strong>,
              S-Kumar Medical has continually modernized hospital gas infrastructure with indigenous engineering,
              strict quality control, and dependable after-sales support.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#/contact"
                onClick={(e) => onNavigate('#/contact', e)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-md hover:bg-primary-40 transition-colors"
              >
                <span>Schedule a Meeting</span>
              </a>
              <a
                href="tel:+918047835389"
                className="inline-flex items-center gap-2 px-6 py-3 rounded border border-white/25 text-pure-white font-label text-label-md hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>+91 80478 35389</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col gap-2">
          <span className="font-label text-label-sm text-primary-40 uppercase tracking-[0.2em]">
            CERTIFICATIONS &amp; STANDARDS
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-navy">
            Built to International Standards
          </h2>
          <p className="font-body text-body-md text-text-grey">
            Our manufacturing processes and products comply with stringent national and international medical standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="bg-light-background border border-light-outline rounded-md p-6 text-center flex flex-col items-center gap-3"
            >
              <span className="material-symbols-outlined text-primary-blue text-[28px]" aria-hidden="true">
                {cert.icon}
              </span>
              <h3 className="font-title text-title-md text-dark-navy">{cert.title}</h3>
              <p className="font-body text-body-sm text-text-grey leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-dark-navy text-pure-white py-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-headline text-headline-md text-pure-white">
              Ready to Equip Your Healthcare Facility?
            </h2>
            <p className="font-body text-body-md text-primary-90 mt-1">
              Get in touch with our team for a tailored quotation and technical consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#/contact"
              onClick={(e) => onNavigate('#/contact', e)}
              className="px-6 py-3 rounded bg-pure-white text-dark-navy font-label text-label-md hover:bg-primary-95 transition-colors"
            >
              Request a Quote
            </a>
            <a
              href="#/products"
              onClick={(e) => onNavigate('#/products', e)}
              className="px-6 py-3 rounded border border-white/30 text-pure-white font-label text-label-md hover:bg-white/10 transition-colors"
            >
              View Products
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
