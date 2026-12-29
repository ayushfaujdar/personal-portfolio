import { useEffect, useRef, useState } from 'react';
import { WORKS_DATA } from '../data/siteData';

const PREVIEW_W = 1280; // desktop width the live site is rendered at, then scaled down
const PREVIEW_H = 2000; // rendered page height we pan through

// Live website preview inside a browser frame. The real site loads in an
// iframe (lazily, when near the viewport) and slowly pans top-to-bottom
// while in view; hovering pauses it. Clicks pass through to the card link.
function LivePreview({ work, fill = false }) {
  const viewRef = useRef(null);
  const frameRef = useRef(null);
  const metricsRef = useRef({ scale: 0.5, panPx: 0 });
  const stateRef = useRef({ y: 0, dir: 1, wait: 0, active: false, hover: false });
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Measure the viewport box so the 1280px-wide site scales to fit exactly.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return undefined;
    const measure = () => {
      const w = view.clientWidth;
      const h = view.clientHeight;
      if (!w || !h) return;
      const scale = w / PREVIEW_W;
      metricsRef.current = { scale, panPx: Math.max(0, PREVIEW_H * scale - h) };
      const frame = frameRef.current;
      if (frame) {
        const { y } = stateRef.current;
        frame.style.transform = `translate3d(0, ${(-y * metricsRef.current.panPx).toFixed(1)}px, 0) scale(${scale})`;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(view);
    return () => ro.disconnect();
  }, []);

  // Load the iframe only when it approaches the viewport; pan only in view.
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return undefined;
    const loadIo = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          loadIo.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );
    const activeIo = new IntersectionObserver(
      (entries) => {
        stateRef.current.active = entries[0].isIntersecting;
      },
      { threshold: 0.18 }
    );
    loadIo.observe(view);
    activeIo.observe(view);
    return () => {
      loadIo.disconnect();
      activeIo.disconnect();
    };
  }, []);

  // Slow vertical pan: down over ~26s, pause, back up over ~12s, repeat.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let prev = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const s = stateRef.current;
      const frame = frameRef.current;
      const { scale, panPx } = metricsRef.current;
      if (frame && s.active && !s.hover && panPx > 0) {
        if (s.wait > 0) {
          s.wait -= dt;
        } else {
          s.y += (dt / (s.dir > 0 ? 26 : 12)) * s.dir;
          if (s.y >= 1) {
            s.y = 1;
            s.dir = -1;
            s.wait = 1.6;
          } else if (s.y <= 0) {
            s.y = 0;
            s.dir = 1;
            s.wait = 1.6;
          }
        }
        frame.style.transform = `translate3d(0, ${(-s.y * panPx).toFixed(1)}px, 0) scale(${scale})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const displayUrl = work.url.replace('https://', '').replace(/\/$/, '');

  return (
    <span
      className={`live-preview ${fill ? 'is-fill' : ''}`}
      onMouseEnter={() => {
        stateRef.current.hover = true;
      }}
      onMouseLeave={() => {
        stateRef.current.hover = false;
      }}
    >
      <span className="live-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="live-url">{displayUrl}</span>
        <span className="live-pill">● LIVE</span>
      </span>
      <span ref={viewRef} className="live-view">
        <span
          className="live-placeholder"
          style={{
            background: `linear-gradient(140deg, ${work.accent} 0%, #0c0f0d 88%)`,
          }}
          aria-hidden="true"
        >
          <b>{work.name}</b>
          <span>{work.category}</span>
          <em>Loading live preview…</em>
        </span>
        {shouldLoad && (
          <iframe
            ref={frameRef}
            className={`live-frame ${loaded ? 'is-loaded' : ''}`}
            src={work.url}
            title={`${work.name} — live website preview`}
            width={PREVIEW_W}
            height={PREVIEW_H}
            loading="lazy"
            scrolling="no"
            tabIndex={-1}
            aria-hidden="true"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setLoaded(true)}
          />
        )}
      </span>
    </span>
  );
}

// Works choreography kept from the original design:
// 1. Sticky mosaic grid that gathers into a stack and expands to a full
//    cinema feature (HealUp, live preview)
// 2. Smooth scroll-zooming vertical cards with live auto-scrolling previews
// 8 works upfront, "View all" reveals the remaining 3. Click = live site.
export default function Works({ onSfx, onOpenEnquiry }) {
  const gatherTrackRef = useRef(null);
  const gatherInRef = useRef(null);
  const labelRef = useRef(null);
  const cardRefs = useRef([]);
  const bigRef = useRef(null);
  const chipRef = useRef(null);
  const zoomFigRefs = useRef([]);
  const [showAll, setShowAll] = useState(false);

  const visibleWorks = showAll ? WORKS_DATA : WORKS_DATA.slice(0, 8);

  useEffect(() => {
    const track = gatherTrackRef.current;
    const inner = gatherInRef.current;
    if (!track || !inner) return undefined;

    const works = showAll ? WORKS_DATA : WORKS_DATA.slice(0, 8);
    const total = works.length;
    let layout = null;
    const zoomScales = works.slice(1).map(() => 0.78);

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
        grid: works.map((_, idx) => ({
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

    const setBigVisible = (visible) => {
      if (bigRef.current) {
        bigRef.current.style.opacity = visible ? '1' : '0';
        bigRef.current.style.visibility = visible ? 'visible' : 'hidden';
      }
      if (chipRef.current) {
        chipRef.current.style.opacity = visible ? '1' : '0';
        chipRef.current.style.visibility = visible ? 'visible' : 'hidden';
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      if (layout) {
        const rect = track.getBoundingClientRect();
        const travel = Math.max(1, rect.height - (inner.clientHeight || window.innerHeight));
        const p = clamp(-rect.top / travel);

        if (p < R) {
          setBigVisible(false);
          if (labelRef.current) labelRef.current.style.opacity = String(1 - clamp(p / H));

          cardRefs.current.forEach((el, idx) => {
            if (!el || !layout.grid[idx]) return;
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
          setBigVisible(true);
          if (labelRef.current) labelRef.current.style.opacity = '0';
        }
      }

      // Smooth exponential damping zoom on vertical story cards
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
  }, [showAll]);

  const firstWork = WORKS_DATA[0];

  return (
    <section id="works" className="wk-section" data-label="Works" data-tone="dark">
      <div className="sec-inner wk-head">
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <div>
            <p className="eyebrow">Works · {WORKS_DATA.length} live websites</p>
            <h2 className="sec-title">Websites I’ve built — open them, they’re live.</h2>
          </div>
          <p className="sec-sub">
            Every preview below is the real website, scrolling by itself. Hover to pause,
            click to open it full-size. HealUp is a live project; the rest are full demo
            concepts built for real businesses in India and the US.
          </p>
        </div>
      </div>

      {/* Stage 1: Mosaic Gather -> Full Hero Feature (HealUp live preview) */}
      <div ref={gatherTrackRef} className="wga">
        <div ref={gatherInRef} className="wga-in">
          <p ref={labelRef} className="wga-lab">
            Selected works · {visibleWorks.length} of {WORKS_DATA.length}
          </p>

          {visibleWorks.map((w, idx) => (
            <div
              key={w.name}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="wga-c"
              aria-hidden="true"
            >
              <div
                className="wga-mini"
                style={{
                  background: `linear-gradient(145deg, ${w.accent} 0%, #0c0f0d 90%)`,
                }}
              >
                <span className="wga-mini-top">
                  <span className="wga-mini-tag">{w.tag}</span>
                  <span className="wga-mini-idx">{String(idx + 1).padStart(2, '0')}</span>
                </span>
                <span className="wga-mini-bottom">
                  <b>{w.name}</b>
                  <span>{w.category}</span>
                </span>
              </div>
            </div>
          ))}

          <a
            ref={bigRef}
            className="wga-big"
            href={firstWork.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${firstWork.name} live website`}
            onClick={onSfx}
          >
            <LivePreview work={firstWork} fill />
          </a>

          <a
            ref={chipRef}
            className="wk-chip"
            href={firstWork.url}
            target="_blank"
            rel="noreferrer"
            onClick={onSfx}
          >
            <b>{firstWork.name}</b>
            <span>{firstWork.category}</span>
            <i>01 / {WORKS_DATA.length} · Visit live site ↗</i>
          </a>
        </div>
      </div>

      {/* Stage 2: Scroll-Zooming Editorial Project Stack with live previews */}
      <ol className="wz-st">
        {visibleWorks.slice(1).map((work, idx) => (
          <li key={work.name} className="wz-item">
            <a
              className="wz-btn"
              href={work.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${work.name} live website`}
              onClick={onSfx}
            >
              <figure
                ref={(el) => {
                  zoomFigRefs.current[idx] = el;
                }}
                className="wz-f"
              >
                <LivePreview work={work} />
              </figure>
              <span className="wk-cap">
                <span className="wk-cap-left">
                  <b className="wk-n">{work.name}</b>
                  <span className="wk-cat">{work.category}</span>
                  <span className="wk-tag">{work.tag}</span>
                </span>
                <span className="wk-cap-right">
                  <span className="wk-visit">Visit live site ↗</span>
                  <span className="wk-idx">
                    {String(idx + 2).padStart(2, '0')} / {WORKS_DATA.length}
                  </span>
                </span>
              </span>
              <span className="wk-summary">{work.summary}</span>
              <span className="wk-features">{work.features.map((f) => <i key={f}>✓ {f}</i>)}</span>
            </a>
          </li>
        ))}
      </ol>

      <div className="wk-more">
        {!showAll ? (
          <button
            type="button"
            className="pill-btn wk-more-btn"
            onClick={() => {
              onSfx();
              setShowAll(true);
            }}
          >
            View all {WORKS_DATA.length} works ↓
          </button>
        ) : (
          <>
          <button
            type="button"
            className="pill-btn wk-more-btn"
            onClick={() => {
              onSfx();
              onOpenEnquiry('Website Design');
            }}
          >
            Want one like these? Start your project →
          </button>{' '}
            <button type="button" className="pill-btn wk-more-btn" onClick={() => { onSfx(); setShowAll(false); }}>
              Show less ↑
            </button>
          </>
        )}
      </div>
    </section>
  );
}
