import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT, FAQ_DATA } from '../data/siteData';
import FieldVisual from './FieldVisual';

// Benefits & FAQ (keeps the original 3-column scroll-scrubbed parallax).
// Honest answers only — no invented testimonials or awards.
export default function Release({ onSfx, onOpenInfo }) {
  const secRef = useRef(null);
  const colRefs = useRef([]);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return undefined;

    const st = ScrollTrigger.create({
      trigger: sec,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        // Opposing column parallax from the original design
        if (colRefs.current[0]) {
          colRefs.current[0].style.transform = `translate3d(0, ${(80 - p * 220).toFixed(1)}px, 0)`;
        }
        if (colRefs.current[1]) {
          colRefs.current[1].style.transform = `translate3d(0, ${(-140 + p * 220).toFixed(1)}px, 0)`;
        }
        if (colRefs.current[2]) {
          colRefs.current[2].style.transform = `translate3d(0, ${(110 - p * 250).toFixed(1)}px, 0)`;
        }
      },
    });

    return () => st.kill();
  }, []);

  const col1 = FAQ_DATA.slice(0, 3);
  const col2 = FAQ_DATA.slice(3, 6);
  const col3 = [...FAQ_DATA.slice(6), FAQ_DATA[0]];

  return (
    <section id="faq" ref={secRef} className="rl-section" data-label="FAQ" data-tone="dark">
      <div className="sec-inner">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Benefits &amp; FAQ</p>
            <h2 className="sec-title">Why a website, and what it costs.</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p className="sec-sub">
              Straight answers before you spend a rupee. Tap any card to read it in full,
              or ask me anything directly.
            </p>
            <div className="rl-actions">
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  onSfx();
                  onOpenInfo('faq', 'All benefits & FAQ');
                }}
              >
                Read all answers
              </button>
              <a className="pill-btn" href={`mailto:${CONTACT.email}`}>
                Email me ↗
              </a>
              <a
                className="pill-btn"
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Instagram {CONTACT.instagramHandle} ↗
              </a>
            </div>
          </div>
        </div>

        <div className="rl-columns-wrap">
          {[col1, col2, col3].map((colItems, cIdx) => (
            <div
              key={cIdx}
              ref={(el) => {
                colRefs.current[cIdx] = el;
              }}
              className="rl-col"
            >
              {colItems.map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  className="rl-card"
                  style={{ textAlign: 'left' }}
                  onClick={() => {
                    onSfx();
                    onOpenInfo('article', item);
                  }}
                >
                  <div className="rl-card-img">
                    <FieldVisual type={item.visual} />
                  </div>
                  <div className="rl-card-body">
                    <span className="rl-card-tag">{item.tag}</span>
                    <h3 className="rl-card-title">{item.title}</h3>
                    <p className="rl-card-text">{item.text}</p>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
