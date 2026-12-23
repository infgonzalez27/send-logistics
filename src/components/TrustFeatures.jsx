const ITEMS = [
  {
    icon: 'fa-solid fa-stopwatch',
    title: 'Entregas rápidas y fiables',
    body: 'Vuelos directos semanales y salidas marítimas puntuales.',
  },
  {
    icon: 'fa-solid fa-earth-americas',
    title: 'Cobertura nacional',
    body: 'Retiro en Caracas o despacho puerta a puerta en todo el país.',
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Envíos seguros',
    body: 'Reempaque profesional y resguardo en Doral, Miami.',
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Atención personalizada',
    body: 'Acompañamiento humano directo por WhatsApp en cada paso.',
  },
];

export function TrustFeatures() {
  return (
    <section className="features-section" aria-label="Garantías de Send Logistics">
      <div className="container">
        <div className="features-grid-4 gsap-stagger-grid">
          {ITEMS.map((item) => (
            <article className="feature-minimal-item" key={item.title}>
              <i className={`${item.icon} feature-minimal-icon`} aria-hidden="true" />
              <h3 className="feature-heading">{item.title}</h3>
              <p className="feature-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
