import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HERO_SLIDES } from '../data/logisticsData';

const SLIDE_DURATION_MS = 6500;

export function HeroCarousel({ onOpenCasillero, onSelectTool }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const contentRef = useRef(null);
  const progressRef = useRef(null);

  const count = HERO_SLIDES.length;
  const current = HERO_SLIDES[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [paused, count]);

  // GSAP staggered entrance for slide typography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!contentRef.current || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-gsap-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, contentRef);

    return () => ctx.revert();
  }, [index]);

  // GSAP animated slide progress bar
  useEffect(() => {
    if (!progressRef.current) return;
    gsap.killTweensOf(progressRef.current);
    if (paused) {
      gsap.set(progressRef.current, { scaleX: 1 });
      return;
    }
    gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: SLIDE_DURATION_MS / 1000, ease: 'none' }
    );
  }, [index, paused]);

  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  const handlePrimaryClick = (slide) => {
    if (slide.primaryAction === 'casillero') {
      onOpenCasillero();
      return;
    }
    if (slide.mode) {
      onSelectTool('calc', slide.mode);
    }
  };

  const handleSecondaryClick = (slide) => {
    if (slide.secondaryAction === 'track') {
      onSelectTool('track');
    }
  };

  return (
    <section
      className="hero-carousel-section"
      aria-roledescription="carousel"
      aria-label="Campañas principales de Send Logistics"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container container--wide">
        <div className="hero-carousel-frame">
          {HERO_SLIDES.map((slide, i) => (
            <img
              key={slide.id}
              src={slide.img}
              alt={slide.alt}
              width="1600"
              height="900"
              fetchPriority={i === 0 ? 'high' : undefined}
              loading={i === 0 ? undefined : 'lazy'}
              className={`hero-slide-bg ${i === index ? 'is-active' : ''}`}
              aria-hidden={i !== index}
            />
          ))}

          <div className="hero-slide-veil" aria-hidden="true" />

          <div className="hero-slide-content" ref={contentRef}>
            <span className="hero-eyebrow hero-gsap-item">
              <span className="eyebrow-dot" aria-hidden="true" />
              {current.eyebrow}
            </span>

            <h1 className="hero-editorial-title hero-gsap-item">
              <span className="title-light">{current.titleLight}</span>
              <span className="title-bold">{current.titleBold}</span>
            </h1>

            <p className="hero-editorial-sub hero-gsap-item">{current.subtitle}</p>

            <div className="hero-editorial-actions hero-gsap-item">
              {current.primaryAction === 'casillero' ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handlePrimaryClick(current)}
                >
                  {current.primaryLabel}
                </button>
              ) : (
                <a
                  href={current.primaryHref}
                  className="btn btn-primary"
                  onClick={() => handlePrimaryClick(current)}
                >
                  {current.primaryLabel}
                </a>
              )}

              {current.secondaryAction === 'track' ? (
                <a
                  href="#herramientas"
                  className="text-link"
                  onClick={() => handleSecondaryClick(current)}
                >
                  {current.secondaryLabel}
                </a>
              ) : (
                <a
                  href={current.secondaryHref}
                  target={current.secondaryHref?.startsWith('http') ? '_blank' : undefined}
                  rel={current.secondaryHref?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="text-link"
                >
                  {current.secondaryLabel}
                  {current.secondaryHref?.startsWith('http') && (
                    <i className="fa-solid fa-arrow-up-right-from-square fa-xs" aria-hidden="true" />
                  )}
                </a>
              )}
            </div>
          </div>

          <div className="hero-carousel-controls">
            <div className="carousel-dots" role="tablist" aria-label="Seleccionar diapositiva">
              {HERO_SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Ir a ${slide.titleBold}`}
                  className={`carousel-bar-btn ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                >
                  <span className="carousel-bar-num mono-val">0{i + 1}</span>
                  <span className="carousel-bar-track">
                    <span
                      ref={i === index ? progressRef : null}
                      className="carousel-bar-fill"
                    />
                  </span>
                </button>
              ))}
            </div>

            <div className="carousel-arrows">
              <button
                type="button"
                className="carousel-arrow-btn"
                aria-label="Diapositiva anterior"
                onClick={goPrev}
              >
                <i className="fa-solid fa-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="carousel-arrow-btn"
                aria-label="Siguiente diapositiva"
                onClick={goNext}
              >
                <i className="fa-solid fa-chevron-right" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
