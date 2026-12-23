import { useRef, useState } from 'react';

export function Box3DPreview({ length, width, height, mode }) {
  const [rot, setRot] = useState({ x: -20, y: -32 });
  const dragRef = useRef({ active: false, x: 0, y: 0 });

  const l = Math.max(1, Number(length) || 1);
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const maxDim = Math.max(l, w, h, 1);

  // Normalize proportions cleanly into px (max 94px)
  const bx = Math.round(Math.max(30, (l / maxDim) * 94));
  const by = Math.round(Math.max(26, (h / maxDim) * 84));
  const bz = Math.round(Math.max(30, (w / maxDim) * 94));

  const onPointerDown = (e) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    setRot((prev) => ({
      x: Math.max(-65, Math.min(20, prev.x - dy * 0.6)),
      y: prev.y + dx * 0.75,
    }));
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="box3d-card">
      <div className="box3d-header">
        <span className="box3d-label">Vista 3D proporcional</span>
        <span className="box3d-dims mono-val">
          {l} × {w} × {h} in
        </span>
      </div>

      <div
        className="css3d-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        aria-label="Vista previa 3D interactiva de tu caja"
      >
        <div
          className="css3d-cube"
          style={{
            '--bx': `${bx}px`,
            '--by': `${by}px`,
            '--bz': `${bz}px`,
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          }}
        >
          <div className="css3d-face css3d-front">
            <span className="css3d-label-sticker" />
            <span className={`css3d-stamp ${mode === 'sea' ? 'is-sea' : ''}`} />
          </div>
          <div className="css3d-face css3d-back" />
          <div className="css3d-face css3d-right" />
          <div className="css3d-face css3d-left" />
          <div className="css3d-face css3d-top">
            <span className="css3d-tape" />
          </div>
          <div className="css3d-face css3d-bottom" />
        </div>
      </div>

      <span className="box3d-hint mono-val">
        <i className="fa-solid fa-rotate" aria-hidden="true" /> Arrastra 360°
      </span>
    </div>
  );
}
