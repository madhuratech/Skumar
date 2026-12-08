import { useEffect } from 'react';

const PDF_RESOURCES = [
  {
    title: 'S-Kumar Complete Product Catalog',
    category: 'Full Catalog',
    file: '/docs/SKumar-PDFCatalog.pdf',
    description: 'Comprehensive catalog covering all upstream, midstream, downstream, and supply unit systems.',
  },
  {
    title: 'Automatic Changeover, Zone Alert, Master Alarm & Nurse Call',
    category: 'Control & Alarms',
    file: '/docs/S KUMAR - FULLY AUTOMATIC.pdf',
    description: 'Technical catalog for 4/3/2-source changeover units, Luminous AVSU, Zone Alert, and Nurse Call.',
  },
  {
    title: 'Cylinder Manifolds Gas Control System',
    category: 'Upstream Devices',
    file: '/docs/MANIFOLD.pdf',
    description: 'Modular 2-cylinder manifold headers, HP NRVs, and ordering configurations (1+1 to 14+14).',
  },
  {
    title: 'Piston Regulator & Control Panel Board (GCS)',
    category: 'Upstream Devices',
    file: '/docs/IOX 14 REGULATOR.pdf',
    description: 'High-flow piston regulators, copper/SS braided tailpipes, and GCS control panel boards.',
  },
  {
    title: 'Zonal Valve Box (Area Valve Service Unit)',
    category: 'Midstream Devices',
    file: '/docs/S KUMAR VALVE BOX.pdf',
    description: '1 to 6 gas Top/Side entry valve box specifications, dimensions, and ordering codes.',
  },
  {
    title: 'FLOW CHECK — Valve Box with Area Alarm',
    category: 'Midstream Devices',
    file: '/docs/S KUMAR VALVE BOX WITH ALARM.pdf',
    description: 'Combined area isolation ball valve and digital pressure alarm technical datasheet.',
  },
  {
    title: 'Medical Master Alarm (MMA-40CH)',
    category: 'Midstream Devices',
    file: '/docs/MASTER ALARM.pdf',
    description: '40-channel medical master alarm panel specifications and BMS dry-contact interface.',
  },
  {
    title: 'DIN Standard Medical Gas Terminal Unit',
    category: 'Downstream Devices',
    file: '/docs/DIN  OUTLET - WALL MOUNTING.pdf',
    description: 'DIN 13260-2 / EN ISO 9170-1 wall, panel, pendant, and concealed medical gas outlets.',
  },
  {
    title: 'British Standard Medical Gas Terminal Unit',
    category: 'Downstream Devices',
    file: '/docs/SKUMAR BRITISH STANDARD OUTLET.pdf',
    description: 'BS standard color-coded terminal outlets and model numbers (SK-BS series).',
  },
  {
    title: 'Japanese Standard (JIS T 7101) Outlet',
    category: 'Downstream Devices',
    file: '/docs/SKUMAR JAPANESE STANDARD OUTLET.pdf',
    description: 'JIS T 7101 wall-mounting and concealed medical gas outlets with integrated stop valve.',
  },
  {
    title: 'MED GAS Terminal Unit',
    category: 'Downstream Devices',
    file: '/docs/SKUMAR MEDGAS OUTLET.pdf',
    description: 'Single-lock, front-loading MED GAS outlets and gas-specific connector probes.',
  },
  {
    title: 'Medical Gas Flowmeter & Humidifier',
    category: 'Downstream Devices',
    file: '/docs/SKumar-FLOWMETER.pdf',
    description: 'Adult (0–15), Pediatric (0–5), and Infant (0–3 LPM) BPC flowmeters and humidifiers.',
  },
  {
    title: 'Ward Vacuum Regulator & Collection Jars',
    category: 'Downstream Devices',
    file: '/docs/SKUMAR WARD VACUUM.pdf',
    description: 'Ward vacuum regulators with hydrophobic bacterial filter and 200ml–5000ml jars.',
  },
  {
    title: 'Theatre Suction Unit (Spider & Trolley)',
    category: 'Downstream Devices',
    file: '/docs/SKUMAR TV UNIT.pdf',
    description: 'Dual 2000 ml surgical suction trolleys with overflow protection and bacterial trap.',
  },
  {
    title: 'Bed Head Panels (Horizontal / Vertical)',
    category: 'Medical Supply Units',
    file: '/docs/SKumar-BHP.pdf',
    description: 'Extruded aluminium bed head panels, configurations, and technical specifications.',
  },
  {
    title: 'Ceiling Supply Unit (OT / ICU Pendants)',
    category: 'Medical Supply Units',
    file: '/docs/S KUMAR PENDENT.pdf',
    description: 'Single arm, double arm, rigid, endoscopic, motorized, and bridge pendants + accessories.',
  },
];

export default function ResourcesPage({ onNavigate }) {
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
              <span className="text-pure-white">Resources</span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              Technical Datasheets &amp; Catalogs
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />
            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              Download official S-Kumar Medical product catalogs, technical specification sheets, and ordering codes for
              hospital engineering and tender documentation.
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

      {/* PDF Datasheets Grid */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PDF_RESOURCES.map((doc) => (
            <article
              key={doc.file}
              className="bg-light-background border border-light-outline rounded-md p-6 flex flex-col justify-between gap-4 hover:border-primary-blue transition-colors"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-sm text-primary-40 uppercase tracking-wider">
                    {doc.category}
                  </span>
                  <span className="material-symbols-outlined text-primary-blue text-[20px]" aria-hidden="true">
                    picture_as_pdf
                  </span>
                </div>
                <h2 className="font-title text-title-md text-dark-navy">{doc.title}</h2>
                <p className="font-body text-body-sm text-text-grey leading-relaxed">{doc.description}</p>
              </div>
              <a
                href={doc.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-label-md text-primary-blue hover:text-dark-navy pt-2 border-t border-light-outline"
              >
                <span>Open / Download PDF</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
