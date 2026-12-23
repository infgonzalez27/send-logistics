import { ACCOUNT_PORTALS, OFFICIAL_URLS } from '../data/logisticsData';

export function MiCuentaPage({ onBackHome }) {
  return (
    <section className="account-page">
      <div className="container">
        <button type="button" className="account-back-btn" onClick={onBackHome}>
          <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          Volver al inicio
        </button>

        <div className="account-header">
          <span className="minimal-kicker">Mi cuenta · Portal oficial</span>
          <h1 className="account-title">
            <span className="title-light">Soluciones a </span>
            <span className="title-bold">un solo clic.</span>
          </h1>
          <p className="body-text">
            Selecciona tu perfil para acceder directamente al sistema oficial de Send Logistics (StephyTrackingOnline).
          </p>
        </div>

        <div className="account-grid gsap-stagger-grid">
          {ACCOUNT_PORTALS.map((portal) => (
            <article
              key={portal.id}
              className={`account-card ${portal.featured ? 'account-card--featured' : ''}`}
            >
              <div className="account-card-top">
                <span className="account-card-icon" aria-hidden="true">
                  <i className={portal.icon} />
                </span>
                <span className="pill-badge">{portal.badge}</span>
              </div>

              <h2 className="account-card-title">{portal.title}</h2>
              <p className="account-card-desc">{portal.desc}</p>

              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${portal.featured ? 'btn-primary' : 'btn-outlined'} btn-block`}
              >
                {portal.cta}
                <i className="fa-solid fa-arrow-up-right-from-square fa-xs" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="account-quickbar gsap-reveal">
          <div>
            <strong>¿Solo necesitas consultar una guía o iniciar sesión rápido?</strong>
            <p>Accede directo al portal oficial de rastreo o al inicio de sesión principal.</p>
          </div>
          <div className="account-quickbar-actions">
            <a
              href={OFFICIAL_URLS.tracking}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outlined btn-sm"
            >
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              Rastrear envío oficial
            </a>
            <a
              href={OFFICIAL_URLS.loginAdmin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <i className="fa-solid fa-right-to-bracket" aria-hidden="true" />
              Ir al Login oficial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
