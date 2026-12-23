import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ABOUT_INFO } from '../data/logisticsData';

export function AboutSection() {
  const [tab, setTab] = useState('mission');
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
    );
  }, [tab]);

  return (
    <section className="about-section" id="nosotros">
      <div className="container">
        <div className="about-top-grid">
          <div>
            <span className="minimal-kicker">Quiénes somos · {ABOUT_INFO.group}</span>
            <h2 className="section-heading">
              <span className="title-light">{ABOUT_INFO.headlineLight} </span>
              <span className="title-bold">{ABOUT_INFO.headlineBold}</span>
            </h2>
            <p className="body-text">{ABOUT_INFO.intro}</p>
          </div>

          <div className="about-mv-card">
            <div className="segmented-control" role="tablist" aria-label="Misión y Visión">
              <button
                type="button"
                role="tab"
                className={`seg-tab ${tab === 'mission' ? 'is-active' : ''}`}
                aria-selected={tab === 'mission'}
                onClick={() => setTab('mission')}
              >
                Misión
              </button>
              <button
                type="button"
                role="tab"
                className={`seg-tab ${tab === 'vision' ? 'is-active' : ''}`}
                aria-selected={tab === 'vision'}
                onClick={() => setTab('vision')}
              >
                Visión
              </button>
            </div>

            <p className="about-mv-text" ref={textRef} aria-live="polite">
              {tab === 'mission' ? ABOUT_INFO.mission : ABOUT_INFO.vision}
            </p>

            <div className="about-mv-foot">
              <i className="fa-solid fa-quote-left" aria-hidden="true" />
              <span>Cada envío es un compromiso de confianza y eficiencia.</span>
            </div>
          </div>
        </div>

        <div className="values-grid gsap-stagger-grid" aria-label="Valores de Send Logistics">
          {ABOUT_INFO.values.map((val) => (
            <article className="value-card" key={val.title}>
              <i className={`${val.icon} value-icon`} aria-hidden="true" />
              <h3 className="value-title">{val.title}</h3>
              <p className="value-desc">{val.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
