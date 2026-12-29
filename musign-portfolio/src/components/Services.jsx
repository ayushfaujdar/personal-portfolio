import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_DATA } from '../data/siteData';
import FieldVisual from './FieldVisual';

export default function Services({ onSfx, onOpenEnquiry, scrollToProgress }) {
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const lastIdxRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track) return undefined;

    const st = ScrollTrigger.create({
      trigger: outer,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = Math.max(0, Math.min(1, (self.progress - 0.04) / 0.92));
        const firstCard = cardRefs.current[0];
        const cardW = firstCard ? firstCard.offsetWidth + 24 : 884;
        const maxShift = (SERVICES_DATA.length - 1) * cardW;
        track.style.transform = `translate3d(${(-p * maxShift).toFixed(1)}px, 0, 0)`;

        const idx = Math.min(
          SERVICES_DATA.length - 1,
          Math.max(0, Math.round(p * (SERVICES_DATA.length - 1)))
        );
        if (idx !== lastIdxRef.current) {
          lastIdxRef.current = idx;
          setActiveIdx(idx);
        }
      },
    });

    return () => st.kill();
  }, []);

  useEffect(() => {
    const onJump = (e) => jumpToService(e.detail);
    window.addEventListener('jump-service', onJump);
    return () => window.removeEventListener('jump-service', onJump);
  });

  const jumpToService = (idx) => {
    onSfx();
    lastIdxRef.current = idx;
    setActiveIdx(idx);
    if (outerRef.current && scrollToProgress) {
      const p = 0.04 + (idx / Math.max(1, SERVICES_DATA.length - 1)) * 0.92;
      scrollToProgress(outerRef.current, p);
    }
  };

  return (
    <section
      id="services"
      ref={outerRef}
      className="sv-track-outer"
      data-label="Services"
      data-tone="dark"
    >
      <div className="sv-pin">
        <div className="sec-inner" style={{ width: '100%' }}>
          <div className="sec-head" style={{ marginBottom: 20 }}>
            <div>
              <p className="eyebrow">
                Services · 0{activeIdx + 1} / 0{SERVICES_DATA.length}
              </p>
              <h2 className="sec-title">Services, with honest prices.</h2>
            </div>
            <p className="sec-sub">
              Scroll through six services, or tap a pill. Fixed prices, agreed before we start — no surprises later.
            </p>
          </div>

          <div className="services-tabs" role="tablist" aria-label="Services">
            {SERVICES_DATA.map((srv, idx) => (
              <button
                key={srv.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`sv-tab ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => jumpToService(idx)}
              >
                {srv.tab}
              </button>
            ))}
          </div>

          <div className="sv-viewport">
            <div ref={trackRef} className="sv-track">
              {SERVICES_DATA.map((srv, idx) => {
                const isExp = expandedId === srv.id;
                return (
                  <article
                    key={srv.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={`sv-card ${idx === activeIdx ? 'is-active' : ''}`}
                  >
                    <div className="sv-stage-copy">
                      <div>
                        <span className="sv-index">{srv.index}</span>
                        <h3 className="sv-title">{srv.title}</h3>
                        <p className="sv-subtitle">{srv.subtitle}</p>
                        <p className="sv-price">
                          {srv.price} <span>{srv.priceNote}</span>
                        </p>
                        <p className="sv-desc">{srv.description}</p>
                        <ul className="sv-features">
                          {srv.features.map((f) => <li key={f}>✓ {f}</li>)}
                        </ul>
                        <p className="sv-outcome">{srv.outcome}</p>
                        {isExp && <p className="sv-detail">{srv.detail}</p>}
                      </div>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="pill-btn"
                          onClick={() => {
                            onSfx();
                            setExpandedId(isExp ? null : srv.id);
                          }}
                        >
                          {isExp ? 'Show less' : 'Read more'}
                        </button>
                        <button
                          type="button"
                          className="pill-btn"
                          onClick={() => {
                            onSfx();
                            onOpenEnquiry(srv.title);
                          }}
                        >
                          Start with this →
                        </button>
                      </div>
                    </div>

                    <div className="sv-stage-media">
                      <FieldVisual type={srv.visual} />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
