import { FAQS } from '../data/logisticsData';

export function FaqSection() {
  return (
    <section className="faq-section" id="preguntas">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro">
            <span className="pill-badge">Transparencia total</span>
            <h2 className="section-heading">Preguntas frecuentes</h2>
            <p className="body-text">
              Todo lo que necesitas saber antes de enviar tu próxima caja desde Miami a Venezuela.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => (
              <details key={item.q} className="faq-item" open={idx === 0}>
                <summary className="faq-summary">
                  <span>{item.q}</span>
                  <i className="fa-solid fa-chevron-down faq-chevron" aria-hidden="true" />
                </summary>
                <p className="faq-answer">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
