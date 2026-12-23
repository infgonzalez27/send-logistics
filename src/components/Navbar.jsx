import { useState } from 'react';

export function Navbar({ page, onNavigate, onOpenCasillero, onSelectTool }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="site-header" id="top">
      <div className="container container--wide header-inner">
        <a
          href="#top"
          className="brand-logo"
          aria-label="Send Logistics — Inicio"
          onClick={(e) => {
            if (page !== 'home') {
              e.preventDefault();
              onNavigate('home');
            }
          }}
        >
          <svg
            className="brand-mark"
            width="150"
            height="34"
            viewBox="0 0 220 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="26" cy="26" r="24" fill="#D4E128" />
            <path d="M2 19C14 18 26 20 38 24.5" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M3 27.5C15 25 27 25 38 26" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M7 36C17 31 27 29 38 27.5" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
            <text
              x="58"
              y="29"
              fontFamily="Inter, sans-serif"
              fontWeight="900"
              fontSize="27"
              letterSpacing="-1.2"
              fill="#1D1F1E"
            >
              SEND
            </text>
            <text
              x="59"
              y="45"
              fontFamily="Inter, sans-serif"
              fontWeight="700"
              fontSize="13"
              letterSpacing="2.4"
              fill="#7A7E7B"
            >
              LOGISTICS
            </text>
          </svg>
        </a>

        <nav className="header-links" aria-label="Navegación principal">
          <a
            href="#herramientas"
            className="nav-link"
            onClick={() => {
              onNavigate('home');
              onSelectTool('calc');
            }}
          >
            Cotizar
          </a>
          <a
            href="#herramientas"
            className="nav-link"
            onClick={() => {
              onNavigate('home');
              onSelectTool('track');
            }}
          >
            Rastrear
          </a>
          <a href="#servicios" className="nav-link" onClick={() => onNavigate('home')}>Servicios</a>
          <a href="#nosotros" className="nav-link" onClick={() => onNavigate('home')}>Nosotros</a>
          <a href="#localidades" className="nav-link" onClick={() => onNavigate('home')}>Sedes</a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`nav-link nav-link--account nav-link-btn ${page === 'mi-cuenta' ? 'is-current' : ''}`}
            onClick={() => onNavigate('mi-cuenta')}
          >
            Mi cuenta
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenCasillero}>
            Abrir casillero
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            ) : (
              <i className="fa-solid fa-bars" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="mobile-nav">
          <div className="container mobile-nav-inner">
            <a
              href="#herramientas"
              className="mobile-nav-link"
              onClick={() => {
                onSelectTool('calc');
                closeMobile();
              }}
            >
              Cotizar envío
            </a>
            <a
              href="#herramientas"
              className="mobile-nav-link"
              onClick={() => {
                onSelectTool('track');
                closeMobile();
              }}
            >
              Rastrear guía
            </a>
            <a href="#servicios" className="mobile-nav-link" onClick={closeMobile}>Servicios</a>
            <a href="#nosotros" className="mobile-nav-link" onClick={closeMobile}>Quiénes somos</a>
            <a href="#casillero" className="mobile-nav-link" onClick={closeMobile}>Casillero en Miami</a>
            <a href="#localidades" className="mobile-nav-link" onClick={closeMobile}>Sedes</a>
            <div className="mobile-nav-ctas">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  closeMobile();
                  onOpenCasillero();
                }}
              >
                Abrir casillero gratis
              </button>
              <button
                type="button"
                className="btn btn-outlined"
                onClick={() => {
                  closeMobile();
                  onNavigate('mi-cuenta');
                }}
              >
                Mi cuenta
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="scroll-progress-bar" aria-hidden="true" />
    </header>
  );
}
