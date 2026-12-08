import { useEffect } from 'react';
import { solutions } from '../data/medcoreData';

const SOLUTION_DETAILS = [
  {
    ...solutions[0],
    categoryLink: '#/category/upstream-devices',
    highlights: [
      '4-Source, 3-Source & 2-Source Automatic Changeover Stations',
      'Expandable High-Pressure Cylinder Manifolds (1+1 to 14+14)',
      'Master & Area Alarm Systems with Modbus RTU & BMS Integration',
    ],
  },
  {
    ...solutions[1],
    categoryLink: '#/category/downstream-devices',
    highlights: [
      'Piston-Type High-Flow Regulators for Specialty Gases',
      'Stainless Steel Braided & Annealed Copper Tailpipes',
      'Precision Pressure Monitoring & Gas-Specific Isolation',
    ],
  },
  {
    ...solutions[2],
    categoryLink: '#/category/downstream-devices',
    highlights: [
      'Dual Duty & Standby Medical Vacuum Control Panels (7" HMI)',
      'Ward Vacuum Regulators (200ml to 5000ml) with Bacterial Filters',
      'Mobile Theatre Suction Trolleys (Spider & Trolley Models)',
    ],
  },
  {
    ...solutions[3],
    categoryLink: '#/category/midstream-devices',
    highlights: [
      '1–6 Gas Zonal Valve Boxes (AVSU) with Emergency Break Window',
      'FLOW CHECK & Luminous Illuminated Alarm-Valve Assemblies',
      'DIN, British, JIS & MED GAS Indexed Terminal Outlets',
    ],
  },
];

export default function SolutionsPage({ onNavigate }) {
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
              <span className="text-pure-white">Solutions</span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              End-to-End Medical &amp; Laboratory Gas Solutions
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />
            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              Integrated source, distribution, terminal, and scavenging architectures engineered for acute-care
              hospitals, operating theatres, ICUs, and diagnostic laboratories.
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

      {/* Solutions Grid */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SOLUTION_DETAILS.map((sol) => (
            <article
              key={sol.title}
              className="bg-light-background border border-light-outline rounded-lg overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-60 bg-pure-white border-b border-light-outline p-6 flex items-center justify-center">
                  <img src={sol.imageSrc} alt={sol.imageAlt} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="p-7 flex flex-col gap-3">
                  <h2 className="font-headline text-headline-md text-dark-navy">{sol.title}</h2>
                  <p className="font-body text-body-md text-text-grey leading-relaxed">{sol.description}</p>
                  <ul className="mt-2 flex flex-col gap-2">
                    {sol.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 font-body text-body-sm text-text-dark">
                        <span className="material-symbols-outlined text-[18px] text-primary-blue shrink-0 mt-0.5">
                          check_circle
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <footer className="px-7 py-4 border-t border-light-outline bg-pure-white flex items-center justify-between">
                <a
                  href={sol.categoryLink}
                  onClick={(e) => onNavigate(sol.categoryLink, e)}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary-blue hover:text-dark-navy"
                >
                  <span>Explore Related Products</span>
                  <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                </a>
                <a
                  href="#/contact"
                  onClick={(e) => onNavigate('#/contact', e)}
                  className="font-label text-label-md text-text-grey hover:text-dark-navy"
                >
                  Request Spec
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
