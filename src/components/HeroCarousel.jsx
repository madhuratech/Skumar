import { useCallback, useEffect, useState } from 'react';
import { heroSlides } from '../data/medcoreData';

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timerVersion, setTimerVersion] = useState(0);

  const showSlide = useCallback((index) => {
    setCurrentIndex((index + heroSlides.length) % heroSlides.length);
  }, []);

  const handleManualSelect = useCallback(
    (index) => {
      showSlide(index);
      setTimerVersion((prev) => prev + 1);
    },
    [showSlide]
  );

  useEffect(() => {
    const autoTimer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(autoTimer);
  }, [timerVersion]);

  const currentSlide = heroSlides[currentIndex];
  const formattedCurrent = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(heroSlides.length).padStart(2, '0');

  return (
    <section
      aria-label="Featured corporate highlights"
      aria-roledescription="carousel"
      data-component-id="carousel-default"
      data-component-type="carousel"
      data-component-variant="default"
      className="relative bg-pure-white border-b border-light-outline overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[500px] lg:min-h-[540px]">
        {/* Left Side: Full-Bleed Image Carousel with Curved Blue Divider */}
        <div className="relative lg:col-span-6 min-h-[320px] sm:min-h-[380px] lg:min-h-[540px] bg-dark-navy overflow-hidden">
          {heroSlides.map((slide, index) => {
            const isActive = index === currentIndex;
            return (
              <img
                key={slide.eyebrow}
                id={`hero-slide-img-${index}`}
                src={slide.imageSrc}
                alt={slide.imageAlt}
                className={`hero-slide-img absolute inset-0 w-full h-full object-cover transition-opacity duration-carousel-transition ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            );
          })}

          {/* Subtle gradient scrim for control legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark-navy/45 to-transparent"
            aria-hidden="true"
          />

          {/* Bottom Image Pagination Dots */}
          <div
            role="group"
            aria-label="Slide indicators"
            className="absolute bottom-9 lg:bottom-5 left-1/2 lg:left-[46%] -translate-x-1/2 z-20 flex items-center gap-2.5"
          >
            {heroSlides.map((slide, index) => {
              const isActive = index === currentIndex;
              return (
                <button
                  key={slide.eyebrow}
                  type="button"
                  data-slide-index={index}
                  aria-label={`Slide ${index + 1}`}
                  aria-current={isActive ? 'true' : 'false'}
                  onClick={() => handleManualSelect(index)}
                  className={`hero-dot w-3 h-3 rounded-full transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pure-white ${
                    isActive
                      ? 'bg-primary-blue ring-2 ring-pure-white'
                      : 'bg-pure-white/90 hover:bg-pure-white'
                  }`}
                />
              );
            })}
          </div>

          {/* Desktop Curved Blue Accent & White Divider */}
          <svg
            viewBox="0 0 120 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-0 -right-px h-full w-28 xl:w-32 z-10"
          >
            {/* Deeper blue outer ribbon */}
            <path d="M 6,0 Q 152,250 -10,500 L 14,500 Q 164,250 16,0 Z" fill="#005B94" />
            {/* Primary blue curved accent */}
            <path d="M 12,0 Q 162,250 0,500 L 26,500 Q 176,250 26,0 Z" fill="#007BC3" />
            {/* Soft pale-blue sheen along bottom curve */}
            <path d="M 88,330 Q 60,425 22,500 L 34,500 Q 72,425 93,330 Z" fill="#CBE6FF" fillOpacity="0.6" />
            {/* Right panel white sweep */}
            <path d="M 24,0 Q 174,250 12,500 L 122,500 L 122,0 Z" fill="#FFFFFF" />
          </svg>

          {/* Mobile Bottom Curved Transition */}
          <svg
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute bottom-0 inset-x-0 w-full h-7 z-10"
          >
            <path d="M 0,24 Q 600,66 1200,24 L 1200,60 L 0,60 Z" fill="#007BC3" />
            <path d="M 0,34 Q 600,72 1200,34 L 1200,60 L 0,60 Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Right Side: Synchronized Dynamic Content */}
        <div className="relative lg:col-span-6 flex flex-col justify-center px-6 py-10 sm:px-10 lg:pl-6 lg:pr-14 xl:pr-20 lg:py-14 bg-pure-white overflow-hidden">
          {/* Subtle Decorative Bottom-Right Waves */}
          <svg
            viewBox="0 0 700 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 w-full h-44 lg:h-52 opacity-80"
          >
            <defs>
              <linearGradient id="heroWaveGrad1" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E7F2FF" stopOpacity="0" />
                <stop offset="55%" stopColor="#CBE6FF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#9CD0FF" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="heroWaveGrad2" x1="15%" y1="100%" x2="100%" y2="15%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="60%" stopColor="#D8ECFF" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#8CC7FF" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path
              d="M 80,220 C 260,190 420,175 700,45 L 700,220 Z"
              fill="url(#heroWaveGrad1)"
            />
            <path
              d="M 190,220 C 370,195 510,140 700,95 L 700,220 Z"
              fill="url(#heroWaveGrad2)"
            />
          </svg>

          <div aria-live="polite" className="relative z-10 flex flex-col gap-5 max-w-xl">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-0.5 bg-primary-blue" aria-hidden="true" />
              <span
                id="hero-eyebrow"
                className="font-label text-label-sm text-primary-40 uppercase tracking-widest"
                data-design-text-token="label-sm"
              >
                {currentSlide.eyebrow}
              </span>
            </div>

            <div id="hero-text-container" className="flex flex-col gap-4">
              <h1
                id="hero-title"
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-headline-lg-mobile sm:text-headline-lg lg:text-display-lg text-dark-navy text-balance"
              >
                {currentSlide.title}
              </h1>

              <p
                id="hero-description"
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-text-grey max-w-prose text-pretty"
              >
                {currentSlide.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                id="hero-primary-cta"
                href={currentSlide.ctaHref}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary-blue text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-primary-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <span id="hero-primary-cta-label" data-design-text-token="label-lg">
                  {currentSlide.ctaLabel}
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#about"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full border border-neutral-variant-80 bg-pure-white text-dark-navy font-label text-label-lg transition-colors duration-state-change hover:border-dark-navy hover:bg-light-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <span data-design-text-token="label-lg">Discover More</span>
              </a>
            </div>

            {/* Slide Counter & Segmented Progress Indicators */}
            <div className="flex items-center gap-4 pt-4">
              <span className="font-mono text-mono-md text-text-grey tabular-nums">
                <strong className="text-dark-navy font-bold">{formattedCurrent}</strong> / {formattedTotal}
              </span>

              <div role="group" aria-label="Slide controls" className="flex items-center gap-2">
                {heroSlides.map((slide, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={slide.eyebrow}
                      type="button"
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={isActive ? 'true' : 'false'}
                      onClick={() => handleManualSelect(index)}
                      className={`h-1 w-10 rounded-full transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${
                        isActive
                          ? 'bg-primary-blue'
                          : 'bg-neutral-variant-90 hover:bg-primary-90'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
