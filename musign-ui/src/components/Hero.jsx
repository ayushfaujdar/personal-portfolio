import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_BG, BRAND_FILM_POSTER } from '../data/siteData';

const ABOUT_WORDS =
  'musign makes the world more creative with design and technology.'.split(' ');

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
  const wordRefs = useRef([]);

  // Interactive liquid light shader canvas + PiP kinetic film canvas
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
      grad.addColorStop(0, 'rgba(110, 195, 255, 0.34)');
      grad.addColorStop(0.45, 'rgba(22, 117, 255, 0.14)');
      grad.addColorStop(1, 'rgba(2, 18, 46, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let k = 0; k < 2; k += 1) {
        const rx = canvas.width * 0.5 + Math.cos(t + k * 2.1) * (canvas.width * 0.16);
        const ry = canvas.height * 0.5 + Math.sin(t * 0.9 + k * 1.4) * (canvas.height * 0.14);
        const orb = ctx.createRadialGradient(rx, ry, 10, rx, ry, canvas.width * 0.32);
        orb.addColorStop(0, k === 0 ? 'rgba(147, 197, 253, 0.16)' : 'rgba(56, 189, 248, 0.12)');
        orb.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = orb;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      if (pCtx && pipCanvas) {
        pCtx.clearRect(0, 0, pipCanvas.width, pipCanvas.height);
        const sx = (Math.sin(t * 1.4) * 0.5 + 0.5) * pipCanvas.width;
        const sy = (Math.cos(t * 0.9) * 0.5 + 0.5) * pipCanvas.height;
        const pGrad = pCtx.createRadialGradient(sx, sy, 8, sx, sy, 140);
        pGrad.addColorStop(0, 'rgba(125, 211, 252, 0.42)');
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

  // GSAP ScrollTrigger scrub matching RX7AWT2P.js Hero choreography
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
        data-label="musign"
        data-tone="dark"
        onPointerMove={handlePointerMove}
      >
        <div className="hero-pin">
          <img ref={bgRef} className="hero-bg-img" src={HERO_BG} alt="" />
          <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
          <div ref={coverRef} className="hero-cover-dark" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />

          <div className="hero-stage">
            <h1 ref={leftRef} className="hero-headline-left">
              Design that moves people
            </h1>

            <div ref={centerRef} className="hero-centerpiece">
              <svg ref={ringRef} className="hero-ring" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="49.5" pathLength="1" />
              </svg>
              <div ref={markRef} className="hero-mark-3d">
                <svg viewBox="0 0 183.41 152.84" aria-label="musign 3D mark">
                  <defs>
                    <linearGradient id="m3d" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8fd3ff" />
                      <stop offset="28%" stopColor="#1b6dff" />
                      <stop offset="68%" stopColor="#051c48" />
                      <stop offset="100%" stopColor="#010817" />
                    </linearGradient>
                    <linearGradient id="mEdge" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#d8f0ff" />
                      <stop offset="100%" stopColor="#0a2e72" />
                    </linearGradient>
                  </defs>
                  <path
                    transform="translate(-5,-4)"
                    fill="url(#mEdge)"
                    opacity="0.7"
                    d="M0 0H160.48C173.15 0 183.41 10.26 183.41 22.93V152.84H126.09V59.23C126.09 56.06 123.53 53.49 120.36 53.49H114.63V152.84H68.78V59.23C68.78 56.06 66.21 53.49 63.05 53.49H57.32V152.84H22.93C10.26 152.84 0 142.58 0 129.92Z"
                  />
                  <path
                    fill="url(#m3d)"
                    stroke="rgba(186,230,253,0.55)"
                    strokeWidth="1.4"
                    d="M0 0H160.48C173.15 0 183.41 10.26 183.41 22.93V152.84H126.09V59.23C126.09 56.06 123.53 53.49 120.36 53.49H114.63V152.84H68.78V59.23C68.78 56.06 66.21 53.49 63.05 53.49H57.32V152.84H22.93C10.26 152.84 0 142.58 0 129.92Z"
                  />
                </svg>
              </div>
            </div>

            <p ref={rightRef} className="hero-headline-right">
              the way music does.
            </p>
          </div>

          <div id="about" className="hero-about-overlay">
            <p ref={kickerRef} className="hero-about-kicker">
              About musign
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
              A mid-sized web agency in Seoul. We plan, design, build and operate corporate
              websites, brand sites and commerce on m-CMS, the CMS we built ourselves. Since 2014.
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
            aria-label="Play brand film with sound"
            onClick={() => {
              onSfx();
              onOpenFilm();
            }}
          >
            <img className="bv-pip-img" src={BRAND_FILM_POSTER} alt="IMAGINATION brand film preview" />
            <canvas ref={pipCanvasRef} className="bv-pip-canvas" aria-hidden="true" />
            <div className="bv-pip-overlay">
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
            <span className="ui-copy">© 2026 musign</span>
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
          musign
        </div>
      </div>
    </>
  );
}
