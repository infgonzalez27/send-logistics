import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CITIES = [
  'Caracas',
  'Valencia',
  'Maracay',
  'Maracaibo',
  'Barquisimeto',
  'Lechería / Puerto La Cruz',
  'Otra ciudad',
];

export function CasilleroModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Caracas');
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      setSubmitted(null);
      setCopied(false);
      dialog.showModal();
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(
          dialog,
          { opacity: 0, y: 18, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for closedby="any" light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const code = `SL-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullAddress = `${name.trim()} · Código ${code}`;
    const msg = `Hola Send Logistics, quiero activar mi casillero.\nNombre: ${name.trim()}\nCódigo sugerido: ${code}\nCorreo: ${email.trim()}\nTeléfono: ${phone.trim()}\nCiudad: ${city}`;

    setSubmitted({
      firstName: name.trim().split(' ')[0],
      code,
      fullAddress,
      waUrl: `https://wa.me/584242642381?text=${encodeURIComponent(msg)}`,
    });
  };

  const handleCopyAddress = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      closedby="any"
      aria-labelledby="casillero-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-header">
        <div>
          <span className="pill-badge">Sin costo mensual</span>
          <h1 id="casillero-dialog-title" className="dialog-title">
            Abre tu casillero en Miami
          </h1>
        </div>
        <form method="dialog">
          <button type="submit" className="dialog-close-btn" aria-label="Cerrar ventana">
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </form>
      </div>

      {!submitted ? (
        <form className="dialog-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="reg-name" className="field-label">Nombre completo</label>
            <input
              type="text"
              id="reg-name"
              className="field-input"
              required
              minLength={3}
              autoComplete="name"
              placeholder="Ej. María González"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
            <div className="error-msg">
              <span role="img" aria-label="Error">!</span> Ingresa tu nombre y apellido (mínimo 3 caracteres).
            </div>
          </div>

          <div className="field-group">
            <label htmlFor="reg-email" className="field-label">Correo electrónico</label>
            <span id="reg-email-hint" className="field-hint">
              Te enviaremos tu código de casillero y alertas de paquetes.
            </span>
            <input
              type="email"
              id="reg-email"
              className="field-input"
              required
              autoComplete="email"
              placeholder="nombre@correo.com"
              aria-describedby="reg-email-hint"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="error-msg">
              <span role="img" aria-label="Error">!</span> Ingresa un correo electrónico válido (ej. nombre@correo.com).
            </div>
          </div>

          <div className="dialog-row-2">
            <div className="field-group">
              <label htmlFor="reg-phone" className="field-label">WhatsApp / Teléfono</label>
              <input
                type="tel"
                id="reg-phone"
                className="field-input"
                required
                minLength={8}
                autoComplete="tel"
                placeholder="+58 412 0000000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <div className="error-msg">
                <span role="img" aria-label="Error">!</span> Ingresa un número de teléfono válido.
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="reg-city" className="field-label">Ciudad en Venezuela</label>
              <select
                id="reg-city"
                className="field-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Generar mi código de casillero
          </button>
        </form>
      ) : (
        <div className="dialog-success">
          <span className="pill-badge">¡Casillero pre-asignado!</span>
          <h2 className="dialog-success-title">
            ¡Listo, {submitted.firstName}! Código {submitted.code}
          </h2>
          <p className="dialog-success-copy">
            Confirma tu registro por WhatsApp para activar tu casillero y recibir la dirección exacta de nuestro almacén:
          </p>
          <div className="warehouse-card">
            <div className="warehouse-card-top">
              <span className="warehouse-label">
                <i className="fa-solid fa-location-dot" aria-hidden="true" /> Tu casillero Send Logistics
              </span>
              <button type="button" className="btn btn-outlined btn-xs" onClick={handleCopyAddress}>
                <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'} aria-hidden="true" />
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
            <div className="warehouse-address mono-val">{submitted.fullAddress}</div>
          </div>
          <div className="dialog-success-actions">
            <a
              href={submitted.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-block"
            >
              <i className="fa-brands fa-whatsapp fa-lg" aria-hidden="true" />
              Activar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
