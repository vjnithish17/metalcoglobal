import { useEffect, useRef } from 'react';
import { useUI } from '../context/UIContext';
import './PageBackdrop.css';

const VARIANT_CONFIG = {
  about: {
    particles: 16,
    showLightStreak: true,
    showGrid: true,
    showGeometry: 'blueprint-arcs',
    parallaxDepth: 14,
  },
  products: {
    particles: 12,
    showLightStreak: true,
    showGrid: true,
    showGeometry: 'extrusion-section',
    parallaxDepth: 10,
  },
  'product-details': {
    particles: 10,
    showLightStreak: true,
    showGrid: false,
    showGeometry: 'precision-reticle',
    parallaxDepth: 12,
  },
  industries: {
    particles: 18,
    showLightStreak: false,
    showGrid: true,
    showGeometry: 'structural-truss',
    parallaxDepth: 16,
  },
  capabilities: {
    particles: 12,
    showLightStreak: true,
    showGrid: true,
    showGeometry: 'machining-axes',
    parallaxDepth: 12,
  },
  contact: {
    particles: 14,
    showLightStreak: true,
    showGrid: false,
    showGeometry: 'radial-beacon',
    parallaxDepth: 10,
  },
};

const PARTICLE_SEEDS = Array.from({ length: 18 }, (_, idx) => ({
  id: idx,
  left: `${((idx * 37 + 11) % 92) + 4}%`,
  top: `${((idx * 53 + 17) % 86) + 6}%`,
  size: 2 + (idx % 3) * 1.25,
  delay: `${(idx * 0.65).toFixed(2)}s`,
  duration: `${11 + (idx % 5) * 3}s`,
  opacity: 0.14 + (idx % 4) * 0.08,
}));

export default function PageBackdrop({ variant = 'about' }) {
  const { prefersReducedMotion } = useUI();
  const rootRef = useRef(null);
  const rafRef = useRef(0);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.about;

  useEffect(() => {
    if (prefersReducedMotion || !rootRef.current) return undefined;

    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        if (!rootRef.current) return;
        rootRef.current.style.setProperty('--bg-px', `${(nx * cfg.parallaxDepth).toFixed(1)}px`);
        rootRef.current.style.setProperty('--bg-py', `${(ny * cfg.parallaxDepth).toFixed(1)}px`);
      });
    };

    const handleScroll = () => {
      if (!rootRef.current) return;
      const sy = Math.min(window.scrollY, 900);
      rootRef.current.style.setProperty('--bg-sy', `${(-sy * 0.04).toFixed(1)}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion, cfg.parallaxDepth]);

  const activeParticles = PARTICLE_SEEDS.slice(0, cfg.particles);

  return (
    <div
      ref={rootRef}
      className={`page-backdrop page-backdrop--${variant}`}
      aria-hidden="true"
    >
      {/* Animated Charcoal / Steel / Navy Gradient Layer */}
      <div className="page-backdrop__gradient" />

      {/* Technical Grid Layer with Parallax */}
      {cfg.showGrid && <div className="page-backdrop__grid" />}

      {/* Sweeping Brushed Metallic Light Streak */}
      {cfg.showLightStreak && <div className="page-backdrop__streak" />}

      {/* Page-Specific Industrial Motion Graphics */}
      <svg
        className="page-backdrop__svg"
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMidYMid slice"
      >
        {cfg.showGeometry === 'blueprint-arcs' && (
          <g className="backdrop-draw">
            <circle cx="960" cy="240" r="190" />
            <circle cx="960" cy="240" r="125" strokeDasharray="6 8" />
            <path d="M 640 240 H 1180 M 960 20 V 460" opacity="0.5" />
          </g>
        )}

        {cfg.showGeometry === 'extrusion-section' && (
          <g className="backdrop-draw">
            <rect x="820" y="95" width="240" height="240" rx="14" />
            <rect x="860" y="135" width="60" height="60" rx="4" />
            <rect x="960" y="135" width="60" height="60" rx="4" />
            <rect x="860" y="235" width="60" height="60" rx="4" />
            <rect x="960" y="235" width="60" height="60" rx="4" />
            <circle cx="940" cy="215" r="24" />
          </g>
        )}

        {cfg.showGeometry === 'precision-reticle' && (
          <g className="backdrop-draw">
            <circle cx="920" cy="230" r="160" />
            <path d="M 730 230 H 1110 M 920 40 V 420" />
            <rect x="820" y="130" width="200" height="200" strokeDasharray="4 6" />
          </g>
        )}

        {cfg.showGeometry === 'structural-truss' && (
          <g className="backdrop-draw">
            <path d="M 640 390 L 780 120 L 920 390 L 1060 120 L 1180 350" />
            <path d="M 640 390 H 1180 M 710 255 H 1130" opacity="0.55" />
          </g>
        )}

        {cfg.showGeometry === 'machining-axes' && (
          <g className="backdrop-draw">
            <rect x="760" y="110" width="320" height="210" />
            <path d="M 760 88 H 1080 M 738 110 V 320" strokeDasharray="5 5" />
            <path d="M 760 80 V 96 M 1080 80 V 96 M 730 110 H 746 M 730 320 H 746" />
          </g>
        )}

        {cfg.showGeometry === 'radial-beacon' && (
          <g className="backdrop-draw">
            <circle cx="950" cy="240" r="95" />
            <circle cx="950" cy="240" r="165" strokeDasharray="4 8" />
            <circle cx="950" cy="240" r="235" opacity="0.45" />
          </g>
        )}
      </svg>

      {/* Subtle Floating Metallic Particles */}
      {!prefersReducedMotion && (
        <div className="page-backdrop__particles">
          {activeParticles.map((p) => (
            <span
              key={p.id}
              className="page-backdrop__particle"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
