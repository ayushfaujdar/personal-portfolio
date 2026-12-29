import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STATS_DATA } from '../data/siteData';

export default function Stats() {
  const secRef = useRef(null);
  const [counts, setCounts] = useState(STATS_DATA.map(() => 0));

  useEffect(() => {
    const el = secRef.current;
    if (!el) return undefined;

    const slices = el.querySelectorAll('.stat-slice');
    let triggered = false;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 72%',
      once: true,
      onEnter: () => {
        if (triggered) return;
        triggered = true;

        // 14-slice louvered shutter animation matching RX7AWT2P.js De()
        gsap.to(slices, {
          scaleY: 0,
          duration: 0.75,
          stagger: { amount: 0.45, from: 'start' },
          ease: 'power3.inOut',
        });

        const counter = { p: 0 };
        gsap.to(counter, {
          p: 1,
          duration: 1.25,
          ease: 'power3.out',
          onUpdate: () => {
            setCounts(STATS_DATA.map((item) => Math.round(item.value * counter.p)));
          },
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="stats" ref={secRef} className="sec-dark" data-label="Why me" data-tone="dark">
      <div className="sec-inner">
        <p className="eyebrow">Available for new website projects</p>
        <h2 className="stats-lead">
          One person, end to end — design, build, launch and care. No agency hand-offs.
        </h2>

        <div className="stats-grid">
          {STATS_DATA.map((stat, idx) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-val-wrap">
                <span className="stat-val">{counts[idx]}</span>
                <div className="stat-slices" aria-hidden="true">
                  {Array.from({ length: 14 }).map((_, sIdx) => (
                    <span key={sIdx} className="stat-slice" />
                  ))}
                </div>
              </div>
              <span className="stat-label">
                {stat.label}
                {stat.sub && <em>{stat.sub}</em>}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
