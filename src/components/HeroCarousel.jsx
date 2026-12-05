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

  return (
    <section
      aria-label="Featured corporate highlights"
      aria-roledescription="carousel"
      data-component-id="carousel-default"
      data-component-type="carousel"
      data-component-variant="default"
      className="bg-light-background border-b border-light-outline overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[540px]">
        {/* Left Side (50%): Full-Bleed Image Carousel with Architectural Right Curve */}
        <div className="relative min-h-[300px] lg:min-h-[560px] bg-dark-navy overflow-hidden lg:rounded-r-xl">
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
        </div>

        {/* Right Side (50%): Synchronized Dynamic Content */}
        <div className="flex flex-col justify-between px-6 py-10 lg:px-14 lg:py-16 bg-light-background">
          <div aria-live="polite" className="my-auto flex flex-col gap-6 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-0.5 bg-primary-blue" aria-hidden="true" />
              <span
                id="hero-eyebrow"
                className="font-mono text-mono-md text-primary-40 uppercase tracking-wider"
                data-design-text-token="mono-md"
              >
                {currentSlide.eyebrow}
              </span>
            </div>

            <div key={currentIndex} id="hero-text-container" className="flex flex-col gap-4 hero-text-animate">
              <h1
                id="hero-title"
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="headline-lg"
                className="font-display text-headline-lg-mobile lg:text-headline-lg text-dark-navy text-balance"
              >
                {currentSlide.title}
              </h1>

              <p
                id="hero-description"
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-text-dark max-w-prose text-pretty"
              >
                {currentSlide.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                id="hero-primary-cta"
                href={currentSlide.ctaHref}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary-blue text-pure-white font-label text-label-lg transition-colors duration-state-change hover:bg-primary-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-dark-navy bg-pure-white text-dark-navy font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <span data-design-text-token="label-lg">Discover More</span>
              </a>
            </div>
          </div>

          {/* Carousel Manual Controls & Pagination Indicators */}
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-light-outline max-w-xl">
            <div className="flex items-center gap-3">
              <button
                id="hero-prev-btn"
                type="button"
                aria-label="Previous slide"
                onClick={() => handleManualSelect(currentIndex - 1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-neutral-variant-80 bg-pure-white text-dark-navy transition-colors duration-state-change hover:bg-dark-navy hover:text-pure-white hover:border-dark-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                id="hero-next-btn"
                type="button"
                aria-label="Next slide"
                onClick={() => handleManualSelect(currentIndex + 1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-neutral-variant-80 bg-pure-white text-dark-navy transition-colors duration-state-change hover:bg-dark-navy hover:text-pure-white hover:border-dark-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div role="group" aria-label="Slide controls" className="flex items-center gap-2">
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
                    className={`hero-dot h-2.5 rounded-full transition-colors duration-state-change ${
                      isActive
                        ? 'w-8 bg-dark-navy'
                        : 'w-2.5 bg-neutral-variant-80 hover:bg-primary-40'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
