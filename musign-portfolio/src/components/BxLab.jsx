import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STATEMENT_WORDS =
  'I\u2019M AYUSH \u2014 I DESIGN AND BUILD WEBSITES THAT TURN VISITORS INTO CALLS, BOOKINGS AND ORDERS.'.split(
    ' '
  );

export default function BxLab() {
  const trackRef = useRef(null);
  const markRef = useRef(null);
  const wordRefs = useRef([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const wordProg = clamp((p - 0.05) / 0.72) * STATEMENT_WORDS.length;

        wordRefs.current.forEach((el, idx) => {
          if (!el) return;
          const fill = clamp(wordProg - idx);
          el.style.opacity = (0.16 + fill * 0.84).toFixed(3);
        });

        if (markRef.current) {
          const scale = 0.65 + clamp(p / 0.45) * 0.35;
          const rot = (1 - clamp(p / 0.55)) * -18;
          markRef.current.style.transform = `scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="about" ref={trackRef} className="bx-track" data-label="About" data-tone="light">
      <div className="bx-pin">
        <div className="bxlab-inner">
          <p className="bxlab-eyebrow">About Ayush Faujdar · Web Designer &amp; Developer</p>

          <div ref={markRef} className="bxlab-mark bxlab-letter" aria-hidden="true">
            a<sup>®</sup>
          </div>

          <h2 className="bxlab-statement">
            {STATEMENT_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                className="bx-word"
              >
                {word}
              </span>
            ))}
          </h2>

          <span className="bxlab-sub">ayush® · India + US · Websites that sell</span>
          <p className="bxlab-detail">
            Salons, gyms, cafés, pharmacies and boutiques — I research your brand and
            competitors, design around your photos and prices, build booking, checkout
            and AI chat into the site, and launch it on your domain in about 7 days.
            Fixed price agreed before we start: websites from ₹7,999 / $499.
          </p>
        </div>
      </div>
    </section>
  );
}
