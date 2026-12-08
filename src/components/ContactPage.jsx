import { useEffect } from 'react';
import ContactSection from './ContactSection';

export default function ContactPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-pure-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#002845] via-[#00466B] to-[#0B6CA8] text-pure-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-12 pb-20 lg:pt-14 lg:pb-24 relative z-10">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-2 font-label text-label-sm text-white/80">
              <a href="#home" onClick={(e) => onNavigate('#home', e)} className="hover:text-pure-white">
                Home
              </a>
              <span aria-hidden="true">&gt;</span>
              <span className="text-pure-white">Contact</span>
            </div>
            <h1 className="font-display text-headline-lg-mobile lg:text-[46px] lg:leading-[1.12] text-pure-white">
              Contact S-Kumar Medical
            </h1>
            <div className="w-12 h-1 rounded-full bg-[#00A8E8]" aria-hidden="true" />
            <p className="font-body text-body-lg text-white/90 leading-relaxed">
              Speak directly with our Coimbatore manufacturing and medical gas engineering team for project quotes,
              hospital MGPS specifications, and dealer enquiries.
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

      <ContactSection />
    </div>
  );
}
