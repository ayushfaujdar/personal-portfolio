import { useEffect, useRef, useState } from 'react';
import { WORKS_DATA } from '../data/siteData';

// Exact musign.net/en "story" mode (from RX7AWT2P.js Ce.story):
// 1. Sticky 5x2 mosaic grid ("Selected works · 10") that gathers into center stack and expands to full cinema hero (Hince)
// 2. Smooth scroll-zooming vertical cards (CJ 4DPLEX -> Manyo Factory) with exponential damping (1 - exp(-dt / 0.083))
export default function Works({ onSfx, onOpenEnquiry }) {
  const gatherTrackRef = useRef(null);
  const gatherInRef = useRef(null);
  const labelRef = useRef(null);
  const cardRefs = useRef([]);
  const bigRef = useRef(null);
  const chipRef = useRef(null);
  const zoomFigRefs = useRef([]);
  const [modalWork, setModalWork] = useState(null);

  useEffect(() => {
    const track = gatherTrackRef.current;
    const inner = gatherInRef.current;
    if (!track || !inner) return undefined;

    const total = WORKS_DATA.length;
    let layout = null;
    const zoomScales = WORKS_DATA.slice(1).map(() => 0.78);

    const computeLayout = () => {
      const w = inner.clientWidth;
      const h = inner.clientHeight;
      const mobile = w < 820;
      const cols = mobile ? 2 : 5;
      const rows = Math.ceil(total / cols);
      const gap = mobile ? 8 : 14;
      const cw = Math.min((w * (mobile ? 0.9 : 0.78) - gap * (cols - 1)) / cols, ((h - 220) / rows - gap) * 1.5);
      const ch = cw / 1.5;
      const ox = (w - (cols * cw + (cols - 1) * gap)) / 2;
      const oy = (h - (rows * ch + (rows - 1) * gap)) / 2 + 12;

      const midW = Math.min(w * (mobile ? 0.8 : 0.52), (h - 210) * 1.84);
      const bigW = Math.min(w * 0.86, (h - 200) * 1.62);
      const bigH = bigW / 1.62;
      const bigX = (w - bigW) / 2;
      const bigY = (h - bigH) / 2 - 22;

      layout = {
        grid: WORKS_DATA.map((_, idx) => ({
          x: ox + (idx % cols) * (cw + gap),
          y: oy + Math.floor(idx / cols) * (ch + gap),
          w: cw,
          h: ch,
        })),
        mid: {
          x: (w - midW) / 2,
          y: (h - midW / 1.84) / 2 - 10,
          w: midW,
          h: midW / 1.84,
        },
        big: { x: bigX, y: bigY, w: bigW, h: bigH },
      };

      if (bigRef.current) {
        Object.assign(bigRef.current.style, {
          left: `${bigX}px`,
          top: `${bigY}px`,
          width: `${bigW}px`,
          height: `${bigH}px`,
        });
      }
      if (chipRef.current) {
        Object.assign(chipRef.current.style, {
          left: `${bigX}px`,
          top: `${bigY + bigH + 14}px`,
        });
      }
    };

    computeLayout();
    const ro = new ResizeObserver(computeLayout);
    ro.observe(inner);

    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const lerpRect = (r1, r2, t) => ({
      x: lerp(r1.x, r2.x, t),
      y: lerp(r1.y, r2.y, t),
      w: lerp(r1.w, r2.w, t),
      h: lerp(r1.h, r2.h, t),
    });
    const easeInOutCubic = (x) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    const H = 0.34;
    const R = 0.72;
    let raf = 0;
    let prev = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      if (layout) {
        const rect = track.getBoundingClientRect();
        const travel = Math.max(1, rect.height - (inner.clientHeight || window.innerHeight));
        const p = clamp(-rect.top / travel);

        if (p < R) {
          if (bigRef.current) bigRef.current.style.opacity = '0';
          if (chipRef.current) chipRef.current.style.opacity = '0';
          if (labelRef.current) labelRef.current.style.opacity = String(1 - clamp(p / H));

          cardRefs.current.forEach((el, idx) => {
            if (!el) return;
            const pos =
              p < H
                ? lerpRect(layout.grid[idx], layout.mid, easeInOutCubic(p / H))
                : lerpRect(layout.mid, layout.big, easeInOutCubic((p - H) / (R - H)));
            el.style.zIndex = String(total - idx);
            el.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
            el.style.width = `${pos.w.toFixed(1)}px`;
            el.style.height = `${pos.h.toFixed(1)}px`;
            el.style.opacity = p < H || idx === 0 ? '1' : '0';
          });
        } else {
          cardRefs.current.forEach((el) => {
            if (el) el.style.opacity = '0';
          });
          if (bigRef.current) bigRef.current.style.opacity = '1';
          if (chipRef.current) chipRef.current.style.opacity = '1';
          if (labelRef.current) labelRef.current.style.opacity = '0';
        }
      }

      // Smooth exponential damping zoom on vertical story cards 02..10
      const vh = window.innerHeight;
      const damp = 1 - Math.exp(-dt / 0.083);
      zoomFigRefs.current.forEach((fig, idx) => {
        if (!fig || !fig.parentNode) return;
        const r = fig.parentNode.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const target = 0.78 + 0.22 * clamp((vh - r.top) / (vh + r.height));
        zoomScales[idx] += (target - zoomScales[idx]) * damp;
        fig.style.transform = `scale(${zoomScales[idx].toFixed(4)})`;
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  const firstWork = WORKS_DATA[0];

  return (
    <section id="works" className="wk-section" data-label="Works" data-tone="dark">
      {/* Stage 1: Mosaic Gather -> Full Hero Feature */}
      <div ref={gatherTrackRef} className="wga">
        <div ref={gatherInRef} className="wga-in">
          <p ref={labelRef} className="wga-lab">
            Selected works · {WORKS_DATA.length}
          </p>

          {WORKS_DATA.map((w, idx) => (
            <div
              key={w.name}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="wga-c"
              aria-hidden="true"
            >
              <img src={w.img} alt="" loading="eager" decoding="async" />
            </div>
          ))}

          <figure
            ref={bigRef}
            className="wga-big"
            onClick={() => {
              onSfx();
              setModalWork(firstWork);
            }}
          >
            <img src={firstWork.img} alt={firstWork.name} loading="eager" />
          </figure>

          <button
            ref={chipRef}
            type="button"
            className="wk-chip"
            onClick={() => {
              onSfx();
              setModalWork(firstWork);
            }}
          >
            <b>{firstWork.name}</b>
            <span>{firstWork.category}</span>
            <i>01 / {WORKS_DATA.length}</i>
          </button>
        </div>
      </div>

      {/* Stage 2: Smooth Scroll-Zooming Editorial Project Stack (02..10) */}
      <ol className="wz-st">
        {WORKS_DATA.slice(1).map((work, idx) => (
          <li key={work.name} className="wz-item">
            <button
              type="button"
              className="wz-btn"
              onClick={() => {
                onSfx();
                setModalWork(work);
              }}
            >
              <figure
                ref={(el) => {
                  zoomFigRefs.current[idx] = el;
                }}
                className="wz-f"
              >
                <img src={work.img} alt={work.name} loading="lazy" decoding="async" />
              </figure>
              <span className="wk-cap">
                <span className="wk-cap-left">
                  <b className="wk-n">{work.name}</b>
                  <span className="wk-cat">{work.category}</span>
                </span>
                <span className="wk-cap-right">
                  {work.award && <span className="wk-award">{work.award}</span>}
                  <span className="wk-idx">
                    {String(idx + 2).padStart(2, '0')} / {WORKS_DATA.length}
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {modalWork && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalWork(null)}
        >
          <div className="qe-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="qe-hd">
              <span className="eyebrow" style={{ margin: 0 }}>
                {modalWork.category}
              </span>
              <button type="button" onClick={() => setModalWork(null)}>
                Close ✕
              </button>
            </div>
            <img
              src={modalWork.img}
              alt={modalWork.name}
              style={{
                width: '100%',
                borderRadius: 16,
                marginBottom: 20,
                aspectRatio: '16/9',
                objectFit: 'cover',
              }}
            />
            <h3 style={{ fontSize: 28, margin: '0 0 10px' }}>{modalWork.name}</h3>
            <p style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.6, margin: '0 0 16px' }}>
              {modalWork.summary}
            </p>
            {modalWork.award && <p className="works-award-pill">{modalWork.award}</p>}
            <div className="qe-ft">
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>
                Built &amp; operated by musign
              </span>
              <button
                type="button"
                className="gnb-cta"
                onClick={() => {
                  setModalWork(null);
                  onOpenEnquiry('Website');
                }}
              >
                Start a similar project →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
