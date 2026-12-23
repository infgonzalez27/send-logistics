import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  DESTINATIONS,
  ORIGINS,
  PACKAGE_PRESETS,
  TRACKING_RECORDS,
} from '../data/logisticsData';
import { Box3DPreview } from './Box3DPreview';

export function QuickToolsSection({ activeTab, onTabChange, defaultMode }) {
  // Calculator state
  const [mode, setMode] = useState(defaultMode || 'air');
  const [origin, setOrigin] = useState('miami');
  const [destination, setDestination] = useState('caracas');
  const [weight, setWeight] = useState(10);
  const [length, setLength] = useState(16);
  const [width, setWidth] = useState(12);
  const [height, setHeight] = useState(10);
  const [insured, setInsured] = useState(false);
  const [activePreset, setActivePreset] = useState(null);

  // Tracking state
  const [code, setCode] = useState('');
  const [touched, setTouched] = useState(false);
  const [trackResult, setTrackResult] = useState(null);

  const panelRef = useRef(null);
  const priceDisplayRef = useRef(null);
  const priceCounter = useRef({ value: 69.6 });
  const trackResultRef = useRef(null);

  useEffect(() => {
    if (defaultMode) setMode(defaultMode);
  }, [defaultMode]);

  // Smooth GSAP transition when switching Cotizar <-> Rastrear
  useEffect(() => {
    if (!panelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform' }
    );
  }, [activeTab]);

  const applyPreset = (p) => {
    setActivePreset(p.id);
    setMode(p.mode);
    setWeight(p.weight);
    setLength(p.l);
    setWidth(p.w);
    setHeight(p.h);
  };

  const calc = useMemo(() => {
    const w = Math.max(0.5, Number(weight) || 1);
    const l = Math.max(1, Number(length) || 1);
    const wi = Math.max(1, Number(width) || 1);
    const h = Math.max(1, Number(height) || 1);

    const originObj = ORIGINS.find((o) => o.value === origin) || ORIGINS[0];
    const destObj = DESTINATIONS.find((d) => d.value === destination) || DESTINATIONS[0];

    let base = 0;
    let metricLabel = '';
    let metricValue = '';
    let transit = '';
    let summary = '';

    if (mode === 'air') {
      const volWeight = (l * wi * h) / 166;
      const chargeable = Math.max(w, volWeight);
      base = Math.max(25, chargeable * (5.5 * originObj.mult) + destObj.surcharge);
      metricLabel = 'Peso facturable';
      metricValue = `${chargeable.toFixed(1)} lb`;
      transit = origin === 'china' ? '8 – 12 días hábiles' : '3 – 5 días hábiles';
      summary = `${chargeable.toFixed(1)} lb (${l}x${wi}x${h} in)`;
    } else {
      const cubicFeet = Math.max(1, (l * wi * h) / 1728);
      base = Math.max(30, cubicFeet * (24 * originObj.mult) + destObj.surcharge);
      metricLabel = 'Volumen estimado';
      metricValue = `${cubicFeet.toFixed(2)} ft³`;
      transit = origin === 'china' ? '35 – 45 días' : '12 – 18 días';
      summary = `${cubicFeet.toFixed(2)} ft³ (${l}x${wi}x${h} in)`;
    }

    const insuranceFee = insured ? Math.max(5, base * 0.05) : 0;
    const total = base + insuranceFee;

    const msg = `Hola Send Logistics, quisiera cotizar un envío ${
      mode === 'air' ? 'Aéreo' : 'Marítimo'
    } desde ${originObj.label} hacia ${destObj.label}. Medidas/Peso: ${summary}.${
      insured ? ' Con seguro.' : ''
    } Estimado web: $${total.toFixed(2)} USD.`;

    return {
      metricLabel,
      metricValue,
      transit,
      total,
      whatsappUrl: `https://wa.me/584242642381?text=${encodeURIComponent(msg)}`,
    };
  }, [mode, origin, destination, weight, length, width, height, insured]);

  const isTrackInvalid = touched && code.trim().length < 5;

  // Smooth GSAP animated price counter
  useEffect(() => {
    if (!priceDisplayRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      priceDisplayRef.current.textContent = `$${calc.total.toFixed(2)} USD`;
      return;
    }
    gsap.to(priceCounter.current, {
      value: calc.total,
      duration: 0.42,
      ease: 'power2.out',
      onUpdate: () => {
        if (priceDisplayRef.current) {
          priceDisplayRef.current.textContent = `$${priceCounter.current.value.toFixed(2)} USD`;
        }
      },
    });
  }, [calc.total, activeTab]);

  // Staggered GSAP reveal for tracking timeline steps
  useEffect(() => {
    if (!trackResult || !trackResultRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-step',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.tracking-progress-fill',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.65, ease: 'power3.out' }
      );
    }, trackResultRef);
    return () => ctx.revert();
  }, [trackResult]);

  const lookupTracking = (raw) => {
    const clean = raw.trim().toUpperCase();
    if (clean.length < 5) {
      setTouched(true);
      return;
    }
    const rec = TRACKING_RECORDS[clean] || {
      route: 'Miami, FL (Doral) → Caracas, VE',
      status: 'Registrado en almacén',
      weight: 'En verificación de peso',
      progress: 35,
      steps: [
        { title: 'Recepción Doral', meta: 'Confirmado', state: 'done' },
        { title: 'Pesaje', meta: 'En proceso', state: 'current' },
        { title: 'Despacho', meta: 'Próxima salida', state: 'pending' },
        { title: 'Entrega VE', meta: 'Pendiente', state: 'pending' },
      ],
    };
    setTrackResult({ code: clean, ...rec });
  };

  return (
    <section className="tools-section" id="herramientas">
      <div className="container">
        <div className="tools-card">
          <div className="tools-header">
            <div className="segmented-control" role="tablist" aria-label="Herramientas de envío">
              <button
                type="button"
                role="tab"
                className={`seg-tab ${activeTab === 'calc' ? 'is-active' : ''}`}
                aria-selected={activeTab === 'calc'}
                onClick={() => onTabChange('calc')}
              >
                Cotizar envío
              </button>
              <button
                type="button"
                role="tab"
                className={`seg-tab ${activeTab === 'track' ? 'is-active' : ''}`}
                aria-selected={activeTab === 'track'}
                onClick={() => onTabChange('track')}
              >
                Rastrear guía
              </button>
            </div>

            {activeTab === 'calc' && (
              <div className="mode-switch" role="tablist" aria-label="Modalidad">
                <button
                  type="button"
                  role="tab"
                  className={`mode-tab ${mode === 'air' ? 'is-active' : ''}`}
                  aria-selected={mode === 'air'}
                  onClick={() => {
                    setMode('air');
                    setActivePreset(null);
                  }}
                >
                  <i className="fa-solid fa-plane" aria-hidden="true" />
                  Aéreo
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`mode-tab ${mode === 'sea' ? 'is-active' : ''}`}
                  aria-selected={mode === 'sea'}
                  onClick={() => {
                    setMode('sea');
                    setActivePreset(null);
                  }}
                >
                  <i className="fa-solid fa-ship" aria-hidden="true" />
                  Marítimo
                </button>
              </div>
            )}
          </div>

          <div ref={panelRef}>
          {activeTab === 'calc' ? (
            <div className="calc-minimal-grid">
              <div className="calc-minimal-left">
                <div className="preset-row">
                  {PACKAGE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`preset-chip ${activePreset === p.id ? 'is-active' : ''}`}
                      onClick={() => applyPreset(p)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="route-strip">
                  <div className="route-node">
                    <label htmlFor="calc-origin" className="route-label">Origen</label>
                    <select
                      id="calc-origin"
                      className="route-select"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                    >
                      {ORIGINS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="route-arrow" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right" />
                  </div>
                  <div className="route-node">
                    <label htmlFor="calc-destination" className="route-label">Destino</label>
                    <select
                      id="calc-destination"
                      className="route-select"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d.value} value={d.value}>{d.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="calc-inputs-grid">
                  <div className="field-group">
                    <label htmlFor="calc-weight" className="field-label">Peso (lb)</label>
                    <input
                      type="number"
                      id="calc-weight"
                      className="field-input"
                      value={weight}
                      min="1"
                      step="0.5"
                      inputMode="decimal"
                      onChange={(e) => {
                        setWeight(e.target.value);
                        setActivePreset(null);
                      }}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-length" className="field-label">Largo (in)</label>
                    <input
                      type="number"
                      id="calc-length"
                      className="field-input"
                      value={length}
                      min="1"
                      inputMode="decimal"
                      onChange={(e) => {
                        setLength(e.target.value);
                        setActivePreset(null);
                      }}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-width" className="field-label">Ancho (in)</label>
                    <input
                      type="number"
                      id="calc-width"
                      className="field-input"
                      value={width}
                      min="1"
                      inputMode="decimal"
                      onChange={(e) => {
                        setWidth(e.target.value);
                        setActivePreset(null);
                      }}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-height" className="field-label">Alto (in)</label>
                    <input
                      type="number"
                      id="calc-height"
                      className="field-input"
                      value={height}
                      min="1"
                      inputMode="decimal"
                      onChange={(e) => {
                        setHeight(e.target.value);
                        setActivePreset(null);
                      }}
                    />
                  </div>
                </div>

                <label className="insurance-toggle">
                  <input
                    type="checkbox"
                    checked={insured}
                    onChange={(e) => setInsured(e.target.checked)}
                  />
                  <i className="fa-solid fa-shield-halved" aria-hidden="true" />
                  <span>Incluir seguro de carga estimado</span>
                </label>
              </div>

              <div className="calc-minimal-summary" aria-live="polite">
                <Box3DPreview length={length} width={width} height={height} mode={mode} />

                <span className="summary-kicker">Estimado referencial</span>
                <strong className="summary-price" ref={priceDisplayRef}>
                  ${calc.total.toFixed(2)} USD
                </strong>

                <div className="summary-meta">
                  <div className="summary-row">
                    <span>{calc.metricLabel}</span>
                    <strong className="mono-val">{calc.metricValue}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Tránsito estimado</span>
                    <strong className="mono-val">{calc.transit}</strong>
                  </div>
                </div>

                <a
                  href={calc.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-block"
                >
                  <i className="fa-brands fa-whatsapp fa-lg" aria-hidden="true" />
                  Cotizar por WhatsApp
                </a>
                <span className="summary-footnote">*Tarifa referencial sujeta a confirmación en almacén.</span>
              </div>
            </div>
          ) : (
            <div className="track-minimal-panel" id="rastreo">
              <form
                className="tracking-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  lookupTracking(code);
                }}
                noValidate
              >
                <div>
                  <label htmlFor="tracking-code" className="visually-hidden">
                    Número de guía
                  </label>
                  <input
                    type="text"
                    id="tracking-code"
                    className={`field-input tracking-input ${isTrackInvalid ? 'is-field-invalid' : ''}`}
                    placeholder="Ingresa tu código (ej. SL-MIA-84920)"
                    value={code}
                    minLength={5}
                    required
                    aria-invalid={isTrackInvalid}
                    onChange={(e) => setCode(e.target.value)}
                    onBlur={() => setTouched(true)}
                  />
                  {isTrackInvalid && (
                    <div className="error-msg is-visible">
                      Ingresa un código de guía válido (mínimo 5 caracteres).
                    </div>
                  )}
                </div>
                <button type="submit" className="btn btn-primary">
                  <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                  Rastrear
                </button>
              </form>

              <div className="tracking-demos">
                <span className="tracking-demos-label">Ejemplos:</span>
                {Object.keys(TRACKING_RECORDS).map((demo) => (
                  <button
                    key={demo}
                    type="button"
                    className="demo-chip"
                    onClick={() => {
                      setCode(demo);
                      setTouched(false);
                      lookupTracking(demo);
                    }}
                  >
                    {demo}
                  </button>
                ))}
              </div>

              {trackResult && (
                <div className="tracking-result" ref={trackResultRef} aria-live="polite">
                  <div className="tracking-result-head">
                    <div>
                      <span className="tracking-result-code mono-val">{trackResult.code}</span>
                      <span className="tracking-result-route">
                        {trackResult.route} · {trackResult.weight}
                      </span>
                    </div>
                    <span className="pill-badge">{trackResult.status}</span>
                  </div>

                  <div className="tracking-progress-track" aria-hidden="true">
                    <div className="tracking-progress-fill" style={{ width: `${trackResult.progress}%` }} />
                  </div>

                  <ol className="tracking-timeline">
                    {trackResult.steps.map((s) => (
                      <li
                        key={s.title}
                        className={`timeline-step ${
                          s.state === 'done' ? 'is-done' : s.state === 'current' ? 'is-current' : ''
                        }`}
                      >
                        <div className="timeline-step-top">
                          {s.state === 'done' ? (
                            <i className="fa-solid fa-circle-check" aria-hidden="true" />
                          ) : s.state === 'current' ? (
                            <i className="fa-solid fa-circle-dot" aria-hidden="true" />
                          ) : (
                            <i className="fa-regular fa-circle" aria-hidden="true" />
                          )}
                          <span className="timeline-step-title">{s.title}</span>
                        </div>
                        <span className="timeline-step-meta">{s.meta}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
