import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onDone }) {
  const loaderRef = useRef(null);
  const ringRef = useRef(null);
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const loader = loaderRef.current;
    const ring = ringRef.current;
    if (!loader || !ring) return undefined;

    const diag = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 20;
    const counter = { v: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        if (onDone) onDone();
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 1.05,
      ease: 'power2.inOut',
      onUpdate: () => {
        const val = Math.round(counter.v);
        setPct(val);
        ring.style.strokeDashoffset = String(1 - counter.v / 100);
      },
    })
      .to('.ld-core', { autoAlpha: 0, duration: 0.25 }, 1.05)
      .to(loader, { '--r': `${diag}px`, duration: 0.75, ease: 'expo.inOut' }, 1.1);

    return () => tl.kill();
  }, [onDone]);

  if (hidden) return null;

  return (
    <div ref={loaderRef} className="loader" aria-hidden="true">
      <div className="ld-core">
        <svg className="ld-ring" viewBox="0 0 100 100">
          <circle ref={ringRef} cx="50" cy="50" r="49.5" pathLength="1" />
        </svg>
        <p className="ld-a">
          <span>Design</span>
          <span>that moves</span>
          <span>people</span>
        </p>
        <p className="ld-t">
          MUSIGN<sup style={{ fontSize: '12px' }}>®</sup>
        </p>
        <p className="ld-n">{pct}%</p>
      </div>
    </div>
  );
}
