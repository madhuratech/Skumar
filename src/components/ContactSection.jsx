export default function ContactSection() {
  return (
    <section id="contact" className="bg-dark-navy text-pure-white py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center flex flex-col items-center gap-6">
        <h2
          className="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white text-balance"
          data-design-text-token="headline-lg"
        >
          Looking for Reliable Medical Gas Solutions?
        </h2>
        <p className="font-body text-body-lg text-primary-95 max-w-2xl text-pretty" data-design-text-token="body-lg">
          Connect with our certified medical gas engineers for project specifications, compliance audits, or 24/7
          facility support.
        </p>
        <div className="pt-2">
          <a
            href="mailto:engineering@medcore-gas.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded bg-pure-white text-dark-navy font-label text-label-lg transition-colors duration-state-change hover:bg-primary-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white"
          >
            <span data-design-text-token="label-lg">Contact Us</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
