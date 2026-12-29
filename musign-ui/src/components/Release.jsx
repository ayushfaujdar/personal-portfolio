import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RELEASE_DATA } from '../data/siteData';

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
        // Exact opposing column parallax from RX7AWT2P.js en()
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

  const col1 = RELEASE_DATA.slice(0, 3);
  const col2 = RELEASE_DATA.slice(3, 6);
  const col3 = [...RELEASE_DATA.slice(6), RELEASE_DATA[0]];

  return (
    <section id="release" ref={secRef} className="rl-section" data-label="Release" data-tone="dark">
      <div className="sec-inner">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Release</p>
            <h2 className="sec-title">Made, written, released.</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p className="sec-sub">
              Projects, insights and news we publish ourselves, each told again on our blog and
              Instagram.
            </p>
            <div className="rl-actions">
              <button
                type="button"
                className="pill-btn"
                onClick={() => {
                  onSfx();
                  onOpenInfo('release', 'All Release');
                }}
              >
                All release
              </button>
              <a
                className="pill-btn"
                href="https://blog.naver.com/musigncorp"
                target="_blank"
                rel="noreferrer"
              >
                Blog ↗
              </a>
              <a
                className="pill-btn"
                href="https://www.instagram.com/by.musign/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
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
                    <img src={item.img} alt={item.title} loading="lazy" />
                  </div>
                  <div className="rl-card-body">
                    <span className="rl-card-tag">{item.tag}</span>
                    <h3 className="rl-card-title">{item.title}</h3>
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
