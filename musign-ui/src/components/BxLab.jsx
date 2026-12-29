import { useEffect, useRef } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const STATEMENT_WORDS =
  'musigners BRING SHARP JUDGMENT AND DEEP INSIGHT TO BUILD DIGITAL EXPERIENCES THAT GROW YOUR BRAND.'.split(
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
    <section id="bxlab" ref={trackRef} className="bx-track" data-label="BX Lab" data-tone="light">
      <div className="bx-pin">
        <div className="bxlab-inner">
          <p className="bxlab-eyebrow">musign BX Lab · Brand experience</p>

          <svg
            ref={markRef}
            className="bxlab-mark"
            viewBox="0 0 360 320"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M360 0C267.436 0 191.072 69.4665 180.006 159.199C168.928 69.4665 92.564 0 0 0V320C92.564 320 168.928 250.533 180.006 160.801C191.072 250.533 267.436 320 360 320V0Z" />
          </svg>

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

          <span className="bxlab-sub">musign bxlab</span>
        </div>
      </div>
    </section>
  );
}
