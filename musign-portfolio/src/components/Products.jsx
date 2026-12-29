import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_DATA } from '../data/siteData';
import FieldVisual from './FieldVisual';

// Process section (keeps the original pinned clip-path stack):
// 01 Discovery, 02 Design, 03 Build, 04 Launch & care.
export default function Products({ onSfx, onOpenEnquiry, scrollToProgress }) {
  const trackRef = useRef(null);
  const lastIdxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const idx = Math.min(
          PROCESS_DATA.length - 1,
          Math.max(0, Math.floor(self.progress * PROCESS_DATA.length))
        );
        if (idx !== lastIdxRef.current) {
          lastIdxRef.current = idx;
          setActiveIdx(idx);
        }
      },
    });

    return () => st.kill();
  }, []);

  const jumpToStep = (idx) => {
    onSfx();
    lastIdxRef.current = idx;
    setActiveIdx(idx);
    if (trackRef.current && scrollToProgress) {
      scrollToProgress(trackRef.current, idx / Math.max(1, PROCESS_DATA.length - 1));
    }
  };

  return (
    <section
      id="process"
      ref={trackRef}
      className="pd-track"
      data-label="Process"
      data-tone="dark"
    >
      <div className="pd-pin">
        <div className="sec-inner" style={{ width: '100%' }}>
          <div className="sec-head" style={{ marginBottom: 24 }}>
            <div>
              <p className="eyebrow">
                Process · 0{activeIdx + 1} / 0{PROCESS_DATA.length}
              </p>
              <h2 className="sec-title">From first call to live in about 7 days.</h2>
            </div>
            <p className="sec-sub">
              Scroll through the four steps. You always know what happens next, what it
              costs, and when your website goes live.
            </p>
          </div>

          <div className="pd-shell">
            <div className="pd-rail" role="tablist" aria-label="Process steps">
              {PROCESS_DATA.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`pd-rail-btn ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => jumpToStep(idx)}
                >
                  <span style={{ opacity: 0.5 }}>{step.num}</span>
                  <span>{step.name}</span>
                </button>
              ))}
            </div>

            <div className="pd-stack">
              {PROCESS_DATA.map((step, idx) => (
                <article
                  key={step.num}
                  className={`pd-slide ${idx === activeIdx ? 'is-active' : ''}`}
                >
                  <div className="pd-slide-media">
                    <FieldVisual type={step.visual} />
                    <span className="pd-step-badge">{step.num}</span>
                  </div>

                  <div className="pd-body">
                    <span className="pd-cat">{step.category}</span>
                    <h3 className="pd-name">{step.name}</h3>
                    <p className="pd-desc">{step.description}</p>
                    <div className="pd-apps">
                      {step.points.map((point) => (
                        <span key={point} className="pd-app-chip">
                          ✓ {point}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
                      <button
                        type="button"
                        className="pd-link"
                        onClick={() => {
                          onSfx();
                          onOpenEnquiry('Website Design');
                        }}
                      >
                        Start step 01 — book a free call ↗
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
