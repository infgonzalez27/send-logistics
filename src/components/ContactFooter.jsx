export function ContactFooter({ onOpenCasillero, onOpenAccount }) {
  return (
    <>
      <section className="final-cta-section" id="contacto">
        <div className="container">
          <div className="final-cta-card">
            <div className="final-cta-top">
              <h2 className="display-headline display-headline--lime display-headline--md">
                LISTO PARA TU PRÓXIMO ENVÍO.
              </h2>
              <p className="dark-card-copy">
                Abre tu casillero hoy o comunícate directamente con nuestro equipo en Miami, Orlando o Caracas. Atención personalizada en cada paso.
              </p>
              <div className="final-cta-buttons">
                <button type="button" className="btn btn-primary" onClick={onOpenCasillero}>
                  Abrir casillero gratis
                </button>
                <a
                  href="https://wa.me/584242642381"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link text-link--light"
                >
                  WhatsApp Venezuela (+58 424-2642381)
                </a>
              </div>
            </div>

            <div className="offices-footer-grid">
              <div className="spruce-card">
                <h4>
                  <i className="fa-solid fa-location-dot" aria-hidden="true" /> Miami (Almacén)
                </h4>
                <p className="mono-val">(786) 569-9031 / (305) 629-5016</p>
              </div>
              <div className="spruce-card">
                <h4>
                  <i className="fa-solid fa-location-dot" aria-hidden="true" /> Orlando
                </h4>
                <p className="mono-val">(407) 360-2556</p>
              </div>
              <div className="spruce-card">
                <h4>
                  <i className="fa-solid fa-location-dot" aria-hidden="true" /> Caracas
                </h4>
                <p className="mono-val">+58 424-2642381 · info@send-logistics.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>SEND LOGISTICS</strong>
            <span>Benari Group · Su carga a tiempo y sin contratiempo.</span>
          </div>
          <div className="footer-links">
            <a href="#herramientas">Cotizar</a>
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#localidades">Sedes</a>
            <button type="button" className="footer-link-btn" onClick={onOpenAccount}>
              Mi cuenta
            </button>
            <a href="mailto:info@send-logistics.com">info@send-logistics.com</a>
          </div>
          <p className="footer-copy">© 2026 Send Logistics. Todos los derechos reservados.</p>
        </div>
      </footer>

      <a
        href="https://wa.me/584242642381?text=Hola%20Send%20Logistics%2C%20quisiera%20cotizar%20un%20env%C3%ADo%20de%20Miami%20a%20Venezuela."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-badge"
        aria-label="Cotizar por WhatsApp con Send Logistics"
      >
        <span className="floating-badge-icon" aria-hidden="true">
          <i className="fa-brands fa-whatsapp fa-lg" />
        </span>
        <span className="floating-badge-label">WhatsApp Directo</span>
      </a>
    </>
  );
}
