export function LockerSection() {
  return (
    <section className="linen-band-section" id="casillero">
      <div className="container">
        <div className="linen-grid">
          <div className="linen-intro">
            <span className="pill-badge">Casillero gratuito en EE.UU.</span>
            <h2 className="section-heading">
              Compra en cualquier tienda de EE.UU. Nosotros lo traemos.
            </h2>
            <p className="body-text">
              Abre tu casillero sin costo mensual. Recibe en nuestro almacén en EE.UU., consolida tus compras y recíbelas en Venezuela de forma segura.
            </p>

            <div className="warehouse-card warehouse-card--icons">
              <div className="warehouse-icon-pill">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <span>Miami, FL</span>
              </div>
              <div className="warehouse-icon-pill">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <span>Orlando, FL</span>
              </div>
              <div className="warehouse-icon-pill">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                <span>Caracas, VE</span>
              </div>
            </div>
          </div>

          <ol className="steps-stack">
            <li className="step-card">
              <span className="step-badge">1</span>
              <div>
                <h3>Regístrate gratis en 1 minuto</h3>
                <p>Obtén tu código de consignatario y las indicaciones de recepción en nuestro almacén de Miami u Orlando.</p>
              </div>
            </li>
            <li className="step-card">
              <span className="step-badge">2</span>
              <div>
                <h3>Compra online y envía a nuestro almacén</h3>
                <p>Compra en Amazon, Shein, eBay, Walmart o tus proveedores comerciales. Te avisamos apenas llegue cada caja.</p>
              </div>
            </li>
            <li className="step-card">
              <span className="step-badge">3</span>
              <div>
                <h3>Elige aéreo o marítimo y recibe en Venezuela</h3>
                <p>Consolidamos tus paquetes para ahorrar espacio, enviamos semanalmente y te entregamos en Caracas o a nivel nacional.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
