import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHO_CELLS } from '../data/siteData';

// Who I build for (keeps the original staggered grid reveal).
// Categories match the live works above — no borrowed client logos.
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
    <section id="who" ref={secRef} className="sec-dark" data-label="Who it's for" data-tone="dark">
      <div className="sec-inner">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Who I build for</p>
            <h2 className="sec-title">Local businesses that live on bookings &amp; orders.</h2>
          </div>
          <p className="sec-sub">
            Salons in Indore, a café in Tampa, pet grooming in Miami — if your customers
            find you on Instagram or Google, your website should close the booking.
          </p>
        </div>

        <div className="clients-grid who-grid">
          {WHO_CELLS.map((cell) => (
            <div key={cell.title} className="client-cell who-cell">
              <b>{cell.title}</b>
              <span>{cell.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
