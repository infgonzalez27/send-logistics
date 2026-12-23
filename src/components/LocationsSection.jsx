import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { OFFICES } from '../data/logisticsData';

export function LocationsSection() {
  const [selectedId, setSelectedId] = useState(OFFICES[0].id);
  const selected = OFFICES.find((o) => o.id === selectedId) || OFFICES[0];
  const barRef = useRef(null);

  useEffect(() => {
    if (!barRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      barRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out' }
    );
  }, [selectedId]);

  return (
    <section className="locations-section" id="localidades">
      <div className="container">
        <div className="locations-header">
          <span className="pill-badge">Red internacional</span>
          <h2 className="section-heading">Conectando mundos, superando distancias.</h2>
          <p className="body-text">
            Haz clic en cualquier localidad para ver los detalles de operación y contacto directo.
          </p>
        </div>

        <div className="country-grid gsap-stagger-grid" role="list">
          {OFFICES.map((office) => (
            <button
              key={office.id}
              type="button"
              role="listitem"
              className={`country-item ${selectedId === office.id ? 'is-selected' : ''}`}
              aria-pressed={selectedId === office.id}
              onClick={() => setSelectedId(office.id)}
            >
              <span className="country-thumb">
                <img src={office.img} alt={office.name} width="240" height="240" loading="lazy" />
              </span>
              <span className="country-name">{office.name}</span>
              <span className={`country-role ${office.soon ? 'country-role--soon' : ''}`}>
                {office.role}
              </span>
            </button>
          ))}
        </div>

        <div className="office-detail-bar" ref={barRef} aria-live="polite">
          <div>
            <span className="office-detail-tag mono-val">{selected.tag}</span>
            <h3 className="office-detail-title">
              <i className="fa-solid fa-location-dot office-pin-icon" aria-hidden="true" />
              {selected.title}
            </h3>
          </div>
          <div className="office-detail-meta">
            <span className="office-phone mono-val">
              <i className="fa-solid fa-phone" aria-hidden="true" />
              {selected.phone}
            </span>
            <a
              href={selected.cta}
              target={selected.cta.startsWith('http') ? '_blank' : undefined}
              rel={selected.cta.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="btn btn-primary btn-sm"
            >
              {selected.ctaLabel}
              <i className="fa-solid fa-arrow-up-right-from-square fa-xs" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
