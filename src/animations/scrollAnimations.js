import { gsap } from './gsapConfig';

export function createParallaxImage(element, trigger, { yPercent = 10 } = {}) {
  if (!element || !trigger) return null;

  return gsap.fromTo(
    element,
    { yPercent: -yPercent, scale: 1.08 },
    {
      yPercent,
      scale: 1.02,
      ease: 'none',
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );
}
