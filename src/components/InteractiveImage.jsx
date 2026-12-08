import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import SafeImage from './SafeImage';
import { useUI } from '../context/UIContext';
import { EASE_INDUSTRIAL } from '../animations/motionVariants';
import './InteractiveImage.css';

export default function InteractiveImage({
  src,
  alt,
  aspectRatio = '16 / 10',
  className = '',
  imgClassName = '',
  badge,
  captionTitle,
  captionText,
  loading = 'lazy',
  tiltStrength = 5.5,
  zoomScale = 1.07,
  children,
}) {
  const { prefersReducedMotion } = useUI();
  const containerRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const rx = ((0.5 - y) * tiltStrength).toFixed(2);
      const ry = ((x - 0.5) * (tiltStrength * 1.25)).toFixed(2);
      const px = ((x - 0.5) * -10).toFixed(1);
      const py = ((y - 0.5) * -10).toFixed(1);

      node.style.setProperty('--ii-rx', `${rx}deg`);
      node.style.setProperty('--ii-ry', `${ry}deg`);
      node.style.setProperty('--ii-px', `${px}px`);
      node.style.setProperty('--ii-py', `${py}px`);
      node.style.setProperty('--ii-mx', `${(x * 100).toFixed(1)}%`);
      node.style.setProperty('--ii-my', `${(y * 100).toFixed(1)}%`);
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const node = containerRef.current;
    if (!node) return;
    node.style.setProperty('--ii-rx', '0deg');
    node.style.setProperty('--ii-ry', '0deg');
    node.style.setProperty('--ii-px', '0px');
    node.style.setProperty('--ii-py', '0px');
    node.style.setProperty('--ii-mx', '50%');
    node.style.setProperty('--ii-my', '50%');
  };

  return (
    <motion.div
      className={`interactive-img-stage ${className}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: EASE_INDUSTRIAL }}
    >
      <div
        ref={containerRef}
        className="interactive-img"
        style={{
          aspectRatio,
          '--ii-zoom': zoomScale,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="interactive-img__viewport">
          <SafeImage
            src={src}
            alt={alt}
            loading={loading}
            className={`interactive-img__pic ${imgClassName}`}
          />
        </div>

        <div className="interactive-img__sheen" aria-hidden="true" />
        <div className="interactive-img__scrim" aria-hidden="true" />

        {badge && <span className="interactive-img__badge tech-label">{badge}</span>}

        {(captionTitle || captionText) && (
          <div className="interactive-img__caption">
            {captionTitle && <strong className="interactive-img__cap-title">{captionTitle}</strong>}
            {captionText && <span className="interactive-img__cap-text">{captionText}</span>}
          </div>
        )}

        {children}
      </div>
    </motion.div>
  );
}
