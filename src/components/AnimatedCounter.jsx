import { useEffect, useRef, useState } from 'react';
import { useUI } from '../context/UIContext';

export default function AnimatedCounter({ value, suffix = '', duration = 1400 }) {
  const { prefersReducedMotion } = useUI();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);
  const elRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          let rafId = 0;

          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * value));
            if (progress < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };

          rafId = requestAnimationFrame(tick);
          return () => cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration, prefersReducedMotion]);

  return (
    <span ref={elRef} aria-label={`${value}${suffix}`}>
      {displayValue}
      {suffix}
    </span>
  );
}
