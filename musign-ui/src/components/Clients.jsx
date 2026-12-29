import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CLIENT_LOGOS } from '../data/siteData';

export default function Clients() {
  const secRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return undefined;

    const cells = sec.querySelectorAll('.client-cell');
    gsap.set(cells, { opacity: 0, y: 26, scale: 0.94 });

    const st = ScrollTrigger.create({
      trigger: sec,
      start: 'top 76%',
      once: true,
      onEnter: () => {
        gsap.to(cells, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.025,
          ease: 'power3.out',
        });
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="clients" ref={secRef} className="sec-dark" data-label="Clients" data-tone="dark">
      <div className="sec-inner">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Clients</p>
            <h2 className="sec-title">Working Together</h2>
          </div>
          <p className="sec-sub">
            Long-term digital partners across enterprise, beauty, retail, healthcare, and F&amp;B.
          </p>
        </div>

        <div className="clients-grid">
          {CLIENT_LOGOS.map((logo) => (
            <div key={logo.id} className="client-cell">
              <img src={logo.url} alt={logo.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
