import { useEffect, useRef, useState } from 'react';
import { BRAND_FILM_POSTER, HERO_BG } from '../data/siteData';

export default function BrandFilmModal({ open, onClose, onSfx }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [filmTime, setFilmTime] = useState(0);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(142);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    if (!open || !playing) return undefined;
    const timer = window.setInterval(() => {
      setFilmTime((t) => (t >= 100 ? 0 : +(t + 0.8).toFixed(1)));
    }, 120);
    return () => clearInterval(timer);
  }, [open, playing]);

  // Live 60fps kinetic light & orbital wave film renderer
  useEffect(() => {
    if (!open) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let phase = 0;
    const render = () => {
      if (playing) phase += 0.025;
      canvas.width = 920;
      canvas.height = 518;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sweeping cinema light beams
      const x1 = canvas.width * (0.5 + Math.cos(phase) * 0.32);
      const y1 = canvas.height * (0.5 + Math.sin(phase * 0.7) * 0.28);
      const g = ctx.createRadialGradient(x1, y1, 20, x1, y1, 360);
      g.addColorStop(0, 'rgba(96, 165, 250, 0.38)');
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Concentric kinetic pulse rings
      for (let i = 0; i < 3; i += 1) {
        const r = ((phase * 60 + i * 110) % 330) + 40;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(186, 230, 253, ${Math.max(0, 0.32 - r / 1100)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [open, playing]);

  if (!open) return null;

  const triggerLike = () => {
    onSfx();
    setLiked((v) => {
      setLikesCount((c) => (v ? c - 1 : c + 1));
      return !v;
    });
    const id = Date.now() + Math.random();
    const dx = `${Math.round((Math.random() - 0.5) * 60)}px`;
    setBursts((b) => [...b.slice(-6), { id, dx }]);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Brand film" onClick={onClose}>
      <div className="bvm-box" onClick={(e) => e.stopPropagation()}>
        <img
          src={HERO_BG}
          alt="Brand film visual"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.62,
            transform: playing ? 'scale(1.06)' : 'scale(1)',
            transition: 'transform 6s ease',
          }}
        />
        <img
          src={BRAND_FILM_POSTER}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            mixBlendMode: 'screen',
            opacity: 0.55,
          }}
        />
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        />

        {bursts.map((b) => (
          <span key={b.id} className="bvm-heart-particle" style={{ '--dx': b.dx }}>
            ♥
          </span>
        ))}

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            height: '100%',
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: 'linear-gradient(180deg, rgba(2,12,32,0.3), rgba(2,12,32,0.82))',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="eyebrow" style={{ margin: 0, color: '#fff' }}>
              musign Brand Film · 2026
            </span>
            <button
              type="button"
              aria-label="Close brand film"
              onClick={() => {
                onSfx();
                onClose();
              }}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.14)',
                color: '#fff',
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ textAlign: 'center' }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(34px, 6vw, 68px)',
                letterSpacing: '0.06em',
                margin: 0,
              }}
            >
              IMAGINATION
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.78)', marginTop: 8 }}>
              Design that moves people the way music does.
            </p>
          </div>

          <div>
            <input
              type="range"
              aria-label="Film timeline"
              min="0"
              max="100"
              value={filmTime}
              onChange={(e) => setFilmTime(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#60a5fa', marginBottom: 12 }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => {
                    onSfx();
                    setPlaying((p) => !p);
                  }}
                >
                  {playing ? '❚❚ Pause' : '▶ Play'}
                </button>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>
                  0:{String(Math.round((filmTime / 100) * 45)).padStart(2, '0')} / 0:45
                </span>
              </div>

              <button
                type="button"
                aria-pressed={liked}
                onClick={triggerLike}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  borderRadius: 999,
                  background: liked ? 'rgba(251,113,133,0.22)' : 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: liked ? '#fda4af' : '#fff',
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                <span>{liked ? '♥' : '♡'}</span>
                <span>{likesCount}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
