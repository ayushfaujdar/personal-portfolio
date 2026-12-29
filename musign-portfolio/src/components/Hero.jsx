import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORKS_DATA } from '../data/siteData';
import FieldVisual from './FieldVisual';

const SHOWCASE = [[WORKS_DATA[0],'ecommerce'],[WORKS_DATA[1],'website'],[WORKS_DATA[5],'booking'],[WORKS_DATA[7],'chatbot']];
const MARQUEE = ['Salon websites', 'E-commerce stores', 'AI chatbots', 'Online booking', 'Gym websites', 'Café websites', 'Pet grooming', 'Event decor', 'Pharmacy stores', 'Beauty studios'];

const ABOUT_WORDS = 'Available for new website projects.'.split(' ');

export default function Hero({
  soundOn,
  onToggleSound,
  onOpenFilm,
  onSfx,
  hudBarRef,
  hudRingRef,
  hudLabelRef,
}) {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const pipCanvasRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const centerRef = useRef(null);
  const markRef = useRef(null);
  const ringRef = useRef(null);
  const bgRef = useRef(null);
  const coverRef = useRef(null);
  const kickerRef = useRef(null);
  const subRef = useRef(null);
  const pillRef = useRef(null);
  const wordRefs = useRef([]);

  // Interactive liquid light shader canvas + PiP kinetic film canvas (emerald)
  useEffect(() => {
    const canvas = canvasRef.current;
    const pipCanvas = pipCanvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const pCtx = pipCanvas ? pipCanvas.getContext('2d') : null;
    if (!ctx) return undefined;

    let raf = 0;
    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.5;
    let tx = mx;
    let ty = my;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (pipCanvas) {
        pipCanvas.width = 320;
        pipCanvas.height = 180;
      }
    };
    resize();

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.018;
      mx += (tx - mx) * 0.065;
      my += (ty - my) * 0.065;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grad = ctx.createRadialGradient(
        mx,
        my,
        16,
        mx,
        my,
        Math.max(canvas.width, canvas.height) * 0.52
      );
      grad.addColorStop(0, 'rgba(110, 231, 183, 0.34)');
      grad.addColorStop(0.45, 'rgba(11, 107, 74, 0.22)');
      grad.addColorStop(1, 'rgba(2, 32, 22, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let k = 0; k < 2; k += 1) {
        const rx = canvas.width * 0.5 + Math.cos(t + k * 2.1) * (canvas.width * 0.16);
        const ry = canvas.height * 0.5 + Math.sin(t * 0.9 + k * 1.4) * (canvas.height * 0.14);
        const orb = ctx.createRadialGradient(rx, ry, 10, rx, ry, canvas.width * 0.32);
        orb.addColorStop(0, k === 0 ? 'rgba(167, 243, 208, 0.16)' : 'rgba(52, 211, 153, 0.12)');
        orb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = orb;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (pCtx && pipCanvas) {
        pCtx.clearRect(0, 0, pipCanvas.width, pipCanvas.height);
        const sx = (Math.sin(t * 1.4) * 0.5 + 0.5) * pipCanvas.width;
        const sy = (Math.cos(t * 0.9) * 0.5 + 0.5) * pipCanvas.height;
        const pGrad = pCtx.createRadialGradient(sx, sy, 8, sx, sy, 140);
        pGrad.addColorStop(0, 'rgba(110, 231, 183, 0.42)');
        pGrad.addColorStop(1, 'rgba(0,0,0,0)');
        pCtx.fillStyle = pGrad;
        pCtx.fillRect(0, 0, pipCanvas.width, pipCanvas.height);
      }

      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // GSAP ScrollTrigger scrub hero choreography (kept from the original design)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const span = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
    const smooth = (x) => x * x * (3 - 2 * x);

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const w = window.innerWidth;

        const hProg = smooth(span(p, 0.02, 0.24));
        if (leftRef.current && rightRef.current) {
          leftRef.current.style.transform = `translate3d(${-hProg * w * 0.14}px, 0, 0)`;
          rightRef.current.style.transform = `translate3d(${hProg * w * 0.14}px, 0, 0)`;
          leftRef.current.style.opacity = String(1 - hProg);
          rightRef.current.style.opacity = String(1 - hProg);
        }
        if (pillRef.current) {
          pillRef.current.style.opacity = String(1 - smooth(span(p, 0.04, 0.2)));
        }

        const ringFade = 1 - smooth(span(p, 0.06, 0.26));
        if (ringRef.current) {
          ringRef.current.style.opacity = String(ringFade);
          ringRef.current.style.transform = `scale(${1 + hProg * 0.35})`;
        }

        const logoLift = smooth(span(p, 0.12, 0.48));
        if (centerRef.current) {
          const s = 1 - logoLift * 0.55;
          centerRef.current.style.transform = `translate3d(0, ${-logoLift * 18}vh, 0) scale(${s})`;
          centerRef.current.style.opacity = String(1 - smooth(span(p, 0.32, 0.52)));
        }

        if (bgRef.current) {
          bgRef.current.style.transform = `scale(${1.02 + p * 0.18})`;
        }
        if (coverRef.current) {
          coverRef.current.style.opacity = String(smooth(span(p, 0.18, 0.48)));
        }

        if (kickerRef.current) {
          kickerRef.current.style.opacity = String(smooth(span(p, 0.32, 0.44)));
        }
        const total = ABOUT_WORDS.length;
        const step = 0.38 / total;
        wordRefs.current.forEach((el, idx) => {
          if (!el) return;
          const wp = smooth(span(p, 0.36 + idx * step, 0.48 + idx * step));
          el.style.opacity = String(wp);
          el.style.transform = `translate3d(0, ${((1 - wp) * 0.35).toFixed(3)}em, 0)`;
          el.style.filter = wp >= 0.99 ? 'none' : `blur(${((1 - wp) * 8).toFixed(2)}px)`;
        });
        if (subRef.current) {
          subRef.current.style.opacity = String(smooth(span(p, 0.72, 0.9)));
        }
      },
    });

    return () => st.kill();
  }, []);

  // Direct DOM tilt on mousemove (zero React re-renders)
  const handlePointerMove = (e) => {
    if (!markRef.current) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 16;
    const ny = (e.clientY / window.innerHeight - 0.5) * -16;
    markRef.current.style.transform = `perspective(700px) rotateY(${nx.toFixed(2)}deg) rotateX(${ny.toFixed(2)}deg)`;
  };

  return (
    <>
      <section
        id="top"
        ref={trackRef}
        className="hero-track"
        data-label="ayush®"
        data-tone="dark"
        onPointerMove={handlePointerMove}
      >
        <div className="hero-pin">
          <div ref={bgRef} className="hero-showcase" aria-hidden="true">
            {SHOWCASE.map(([w, visual], i) => (
              <div key={w.name} className={`hero-shot hero-shot-${i}`}>
                <div className="fv-bar"><i /><i /><i /><span>{w.name}</span></div>
                <div className="hero-shot-fallback"><FieldVisual type={visual} /></div>
                <iframe src={w.url} title="" loading="lazy" tabIndex={-1} />
              </div>
            ))}
          </div>
          <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
          <div ref={coverRef} className="hero-cover-dark" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />

          <div className="hero-stage">
            <h1 ref={leftRef} className="hero-headline-left">
              I BUILD WEBSITES
            </h1>

            <div ref={centerRef} className="hero-centerpiece">
              <svg ref={ringRef} className="hero-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49.5" pathLength="1" />
              </svg>
              <div ref={markRef} className="hero-mark-3d" aria-label="ayush®">
                <span className="hero-mark-letter">
                  a<sup>®</sup>
                </span>
              </div>
            </div>

            <p ref={rightRef} className="hero-headline-right">
              THAT SELL.
            </p>
          </div>

          <div className="hero-cta-row">
            <a className="hero-cta is-primary" href="#works">See 11 live websites ↓</a>
            <a className="hero-cta" href="#services">Services &amp; prices</a>
            <span className="hero-cta-note">From ₹7,999 / $499 · Live in ~7 days · India + US</span>
          </div>

          <div className="hero-marquee" aria-hidden="true">
            <div className="hero-marquee-track">
              {[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m} ✦</span>)}
            </div>
          </div>

          <p ref={pillRef} className="hero-availability">
            <span className="hero-availability-dot" aria-hidden="true" />
            Available for new website projects
          </p>

          <div className="hero-about-overlay">
            <p ref={kickerRef} className="hero-about-kicker">
              Ayush Faujdar — Web Designer &amp; Developer
            </p>
            <h2 className="hero-about-words">
              {ABOUT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className="hero-about-word"
                >
                  {word}
                </span>
              ))}
            </h2>
            <p ref={subRef} className="hero-about-sub">
              Business websites, e-commerce stores and AI chatbots for small businesses in
              India and the US — designed, built and launched by one person, typically in
              7 days. Websites from ₹7,999 / $499.
            </p>
          </div>
        </div>
      </section>

      {/* Fixed Bottom Viewport Controls & Scroll Progress Ring */}
      <div ref={hudBarRef} className="hero-bottom-bar">
        <div className="hero-bottom-left">
          <button
            type="button"
            className="bv-pip"
            aria-label="Play intro"
            onClick={() => {
              onSfx();
              onOpenFilm();
            }}
          >
            <div className="bv-pip-img"><FieldVisual type="ecommerce" /></div>
            <canvas ref={pipCanvasRef} className="bv-pip-canvas" aria-hidden="true" />
            <div className="bv-pip-overlay">
              <span className="bv-pip-label">ayush® — intro</span>
              <span className="bv-pip-expand" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8.5 1.5h4v4M5.5 12.5h-4v-4M12.5 1.5 8 6M1.5 12.5 6 8" />
                </svg>
              </span>
            </div>
          </button>

          <div className="ui-bl-row">
            <button
              type="button"
              className={`snd-btn ${soundOn ? 'is-on' : ''}`}
              onClick={onToggleSound}
            >
              {soundOn ? 'SOUND ON' : 'SOUND OFF'}
            </button>
            <span className="ui-copy">© 2026 Ayush Faujdar</span>
          </div>
        </div>

        <div className="ui-ring-wrap" aria-hidden="true">
          <svg className="ui-ring" viewBox="0 0 24 24">
            <circle className="bg" cx="12" cy="12" r="10" />
            <circle
              ref={hudRingRef}
              className="fg"
              cx="12"
              cy="12"
              r="10"
              pathLength="1"
              style={{ strokeDashoffset: '1' }}
            />
          </svg>
        </div>

        <div ref={hudLabelRef} className="hero-bottom-right">
          ayush®
        </div>
      </div>
    </>
  );
}
