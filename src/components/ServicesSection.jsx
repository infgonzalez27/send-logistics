import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SERVICES } from '../data/logisticsData';

export function ServicesSection({ onOpenCasillero }) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const active = SERVICES.find((s) => s.id === activeId) || SERVICES[0];
  const showcaseRef = useRef(null);

  useEffect(() => {
    if (!showcaseRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-copy > *',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.055, ease: 'power2.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        '.service-img',
        { scale: 1.05, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.65, ease: 'power3.out' }
      );
    }, showcaseRef);
    return () => ctx.revert();
  }, [activeId]);

  return (
    <section className="services-section" id="servicios">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="minimal-kicker">Servicios</span>
            <h2 className="section-heading">
              <span className="title-light">Tu paquete en las </span>
              <span className="title-bold">mejores manos.</span>
            </h2>
          </div>

          <div className="segmented-control" role="tablist" aria-label="Servicios de Send Logistics">
            {SERVICES.map((srv) => (
              <button
                key={srv.id}
                type="button"
                role="tab"
                className={`seg-tab ${activeId === srv.id ? 'is-active' : ''}`}
                aria-selected={activeId === srv.id}
                onClick={() => setActiveId(srv.id)}
              >
                {srv.label}
              </button>
            ))}
          </div>
        </div>

        <div className="service-showcase" ref={showcaseRef}>
          <div className="service-copy">
            <span className="service-tag mono-val">{active.tag}</span>
            <h3 className="service-title">{active.title}</h3>
            <p className="service-desc">{active.desc}</p>
            <ul className="service-list">
              {active.bullets.map((bullet) => (
                <li key={bullet}>
                  <i className="fa-solid fa-check service-check" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="service-actions">
              <button type="button" className="btn btn-primary" onClick={onOpenCasillero}>
                Solicitar servicio
              </button>
              <a href="#herramientas" className="text-link">Calcular tarifa</a>
            </div>
          </div>

          <div className="service-media">
            <img
              src={active.img}
              alt={active.alt}
              className="service-img"
              width="2560"
              height="1707"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
