import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroCarousel } from './components/HeroCarousel';
import { QuickToolsSection } from './components/QuickToolsSection';
import { TrustFeatures } from './components/TrustFeatures';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { LockerSection } from './components/LockerSection';
import { LocationsSection } from './components/LocationsSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { CasilleroModal } from './components/CasilleroModal';
import { MiCuentaPage } from './components/MiCuentaPage';
import { useGsapAnimations } from './hooks/useGsapAnimations';

function getPageFromHash() {
  return window.location.hash === '#/mi-cuenta' ? 'mi-cuenta' : 'home';
}

export function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [casilleroOpen, setCasilleroOpen] = useState(false);
  const [toolTab, setToolTab] = useState('calc');
  const [calcMode, setCalcMode] = useState('air');
  const mainRef = useRef(null);

  useGsapAnimations(mainRef, page);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target) => {
    if (target === 'mi-cuenta') {
      if (window.location.hash !== '#/mi-cuenta') {
        window.location.hash = '#/mi-cuenta';
      }
      setPage('mi-cuenta');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (window.location.hash === '#/mi-cuenta') {
        window.history.pushState(null, '', window.location.pathname);
      }
      setPage('home');
    }
  };

  const handleSelectTool = (tab, mode) => {
    setToolTab(tab);
    if (mode) setCalcMode(mode);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <Navbar
        page={page}
        onNavigate={navigate}
        onOpenCasillero={() => setCasilleroOpen(true)}
        onSelectTool={handleSelectTool}
      />

      <main id="main-content" ref={mainRef}>
        {page === 'mi-cuenta' ? (
          <MiCuentaPage onBackHome={() => navigate('home')} />
        ) : (
          <>
            <div className="story-section">
              <HeroCarousel
                onOpenCasillero={() => setCasilleroOpen(true)}
                onSelectTool={handleSelectTool}
              />
            </div>

            <div className="story-section">
              <QuickToolsSection
                activeTab={toolTab}
                onTabChange={setToolTab}
                defaultMode={calcMode}
              />
            </div>

            <div className="story-section">
              <TrustFeatures />
            </div>

            <div className="story-section">
              <ServicesSection onOpenCasillero={() => setCasilleroOpen(true)} />
            </div>

            <div className="story-section">
              <AboutSection />
            </div>

            <div className="story-section">
              <LockerSection />
            </div>

            <div className="story-section">
              <LocationsSection />
            </div>

            <div className="story-section">
              <FaqSection />
            </div>

            <div className="story-section">
              <ContactFooter
                onOpenCasillero={() => setCasilleroOpen(true)}
                onOpenAccount={() => navigate('mi-cuenta')}
              />
            </div>
          </>
        )}
      </main>

      <CasilleroModal isOpen={casilleroOpen} onClose={() => setCasilleroOpen(false)} />
    </>
  );
}

export default App;
