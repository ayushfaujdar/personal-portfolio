import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS_DATA } from '../data/siteData';

export default function Products({ onSfx, onOpenEnquiry, onOpenInfo, scrollToProgress }) {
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
          PRODUCTS_DATA.length - 1,
          Math.max(0, Math.floor(self.progress * PRODUCTS_DATA.length))
        );
        if (idx !== lastIdxRef.current) {
          lastIdxRef.current = idx;
          setActiveIdx(idx);
        }
      },
    });

    return () => st.kill();
  }, []);

  const jumpToProduct = (idx) => {
    onSfx();
    lastIdxRef.current = idx;
    setActiveIdx(idx);
    if (trackRef.current && scrollToProgress) {
      scrollToProgress(trackRef.current, idx / Math.max(1, PRODUCTS_DATA.length - 1));
    }
  };

  return (
    <section
      id="products"
      ref={trackRef}
      className="pd-track"
      data-label="Products"
      data-tone="dark"
    >
      <div className="pd-pin">
        <div className="sec-inner" style={{ width: '100%' }}>
          <div className="sec-head" style={{ marginBottom: 24 }}>
            <div>
              <p className="eyebrow">
                Products · 0{activeIdx + 1} / 0{PRODUCTS_DATA.length}
              </p>
              <h2 className="sec-title">Systems we built ourselves.</h2>
            </div>
            <p className="sec-sub">
              Scroll to transition through our proprietary SaaS, CMS, and e-commerce platforms.
            </p>
          </div>

          <div className="pd-shell">
            <div className="pd-rail" role="tablist" aria-label="Products">
              {PRODUCTS_DATA.map((prod, idx) => (
                <button
                  key={prod.num}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`pd-rail-btn ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => jumpToProduct(idx)}
                >
                  <span style={{ opacity: 0.5 }}>{prod.num}</span>
                  <span>{prod.name}</span>
                </button>
              ))}
            </div>

            <div className="pd-stack">
              {PRODUCTS_DATA.map((prod, idx) => (
                <article
                  key={prod.num}
                  className={`pd-slide ${idx === activeIdx ? 'is-active' : ''}`}
                >
                  <div className="pd-slide-media">
                    <img src={prod.preview} alt={prod.name} />
                    <span
                      style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: 'rgba(15,15,15,0.75)',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {prod.num}
                    </span>
                  </div>

                  <div className="pd-body">
                    <span className="pd-cat">{prod.category}</span>
                    <h3 className="pd-name">{prod.name}</h3>
                    <p className="pd-desc">{prod.description}</p>
                    {prod.apps && (
                      <div className="pd-apps">
                        {prod.apps.map((app) => (
                          <button
                            key={app}
                            type="button"
                            className="pd-app-chip"
                            onClick={() => {
                              onSfx();
                              onOpenInfo('solution', app);
                            }}
                          >
                            {app} ↗
                          </button>
                        ))}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 8 }}>
                      <button
                        type="button"
                        className="pd-link"
                        onClick={() => {
                          onSfx();
                          onOpenEnquiry(prod.name);
                        }}
                      >
                        Product · Get in touch ↗
                      </button>
                      <button
                        type="button"
                        className="pill-btn"
                        onClick={() => {
                          onSfx();
                          onOpenInfo('solution', prod.name);
                        }}
                      >
                        Overview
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
