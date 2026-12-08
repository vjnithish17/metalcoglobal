import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  INDIA_CONNECTIONS,
  INDIA_LOCATIONS,
  INDIA_STATES,
  INDIA_VIEWBOX,
} from '../data/indiaMapData';
import { useUI } from '../context/UIContext';
import { fadeUpVariants } from '../animations/motionVariants';
import './IndiaLocationMap.css';

const IndiaMapScene = lazy(() => import('./IndiaMapScene'));

const SVG_SHADES = ['#f6f9fc', '#eef3f8', '#f2f6fa', '#e8eef4', '#fafcff'];

function detectWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function isLowPowerDevice() {
  if (typeof navigator === 'undefined') return false;
  if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2) {
    return true;
  }
  if (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2) {
    return true;
  }
  return false;
}

function IndiaMapSvgFallback({ hoveredId, setHoveredId, tiltStyle, reducedMotion }) {
  const byId = useMemo(() => {
    const map = {};
    for (const loc of INDIA_LOCATIONS) map[loc.id] = loc;
    return map;
  }, []);

  const viewBox = `${INDIA_VIEWBOX.x} ${INDIA_VIEWBOX.y} ${INDIA_VIEWBOX.width} ${INDIA_VIEWBOX.height}`;

  return (
    <div
      className={`india-map-svg-stage ${reducedMotion ? 'india-map-svg-stage--static' : ''}`}
      style={tiltStyle}
    >
      <svg
        viewBox={viewBox}
        className="india-map-svg"
        role="img"
        aria-label="Metalco Extrusions Global LLP India Locations: Ahmedabad, Pune, Bengaluru, Chennai, Mysore Road, Dobbaspet"
      >
        <circle cx="475" cy="495" r="195" className="india-map-ring" />
        <circle cx="475" cy="495" r="295" className="india-map-ring" />
        <circle cx="475" cy="495" r="395" className="india-map-ring" />
        <circle cx="475" cy="495" r="445" className="india-map-ring india-map-ring--dashed" />

        <g>
          {INDIA_STATES.map((state, idx) => (
            <path
              key={state.id}
              d={state.d}
              fill={SVG_SHADES[idx % SVG_SHADES.length]}
              className="india-map-state"
            >
              <title>{state.name}</title>
            </path>
          ))}
        </g>

        <g>
          {INDIA_CONNECTIONS.map((conn) => {
            const from = byId[conn.from];
            const to = byId[conn.to];
            if (!from || !to) return null;
            const [x1, y1] = from.coords;
            const [x2, y2] = to.coords;
            const cx = (x1 + x2) / 2 + (y1 - y2) * 0.12;
            const cy = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.14;
            return (
              <path
                key={`${conn.from}-${conn.to}`}
                d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
                className={`india-map-arc ${conn.primary ? '' : 'india-map-arc--secondary'}`}
              />
            );
          })}
        </g>

        {INDIA_LOCATIONS.map((loc) => {
          const [cx, cy] = loc.coords;
          const isHq = loc.role === 'hq';
          const isFacility = loc.role === 'facility';
          const r = isHq ? 12 : isFacility ? 6.5 : 9.5;
          const pinFill = isHq ? '#132842' : '#1898c6';

          return (
            <g
              key={loc.id}
              onMouseEnter={() => setHoveredId(loc.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={r * 1.4}
                fill={isHq ? '#239cc7' : '#2fb7e0'}
                className="india-map-pulse"
              />
              <circle cx={cx} cy={cy} r={r} fill={pinFill} stroke="#ffffff" strokeWidth="2.4" />
              <circle cx={cx} cy={cy} r={r * 0.34} fill="#ffffff" />
            </g>
          );
        })}
      </svg>

      {INDIA_LOCATIONS.map((loc) => {
        const leftPct = ((loc.coords[0] - INDIA_VIEWBOX.x) / INDIA_VIEWBOX.width) * 100;
        const topPct = ((loc.coords[1] - INDIA_VIEWBOX.y) / INDIA_VIEWBOX.height) * 100;
        const active = hoveredId === loc.id;
        return (
          <div
            key={loc.id}
            style={{
              position: 'absolute',
              left: `${leftPct.toFixed(2)}%`,
              top: `${topPct.toFixed(2)}%`,
              pointerEvents: 'none',
            }}
          >
            <div
              className={`india-map-pill india-map-pill--${loc.role} india-map-pill--${loc.labelSide} ${
                active ? 'india-map-pill--active' : ''
              }`}
            >
              {loc.role !== 'facility' && <span className="india-map-pill__dot" aria-hidden="true" />}
              <span className="india-map-pill__text">{loc.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function IndiaLocationMap() {
  const { prefersReducedMotion } = useUI();
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const labelRefs = useRef({});
  const [hoveredId, setHoveredId] = useState(null);
  const [enable3D, setEnable3D] = useState(false);
  const [svgTilt, setSvgTilt] = useState({ rx: 3, ry: -2, mx: 50, my: 50 });

  useEffect(() => {
    if (prefersReducedMotion || isLowPowerDevice() || !detectWebGLSupport()) {
      setEnable3D(false);
      return;
    }
    setEnable3D(true);
  }, [prefersReducedMotion]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
    setSvgTilt({
      rx: +(-ny * 5 + 2).toFixed(2),
      ry: +(nx * 6 - 1).toFixed(2),
      mx: +(((nx + 1) / 2) * 100).toFixed(1),
      my: +(((ny + 1) / 2) * 100).toFixed(1),
    });
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setSvgTilt({ rx: 3, ry: -2, mx: 50, my: 50 });
  };

  return (
    <motion.div
      ref={containerRef}
      dir="ltr"
      className="india-map-wrap"
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={fadeUpVariants}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        '--map-mx': `${svgTilt.mx}%`,
        '--map-my': `${svgTilt.my}%`,
      }}
      aria-label="Metalco Extrusions Global LLP India presence map"
    >
      <div className="india-map-glow" aria-hidden="true" />
      <div className="india-map-stage">
        {enable3D ? (
          <Suspense
            fallback={
              <IndiaMapSvgFallback
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
                reducedMotion={prefersReducedMotion}
                tiltStyle={{
                  '--map-rx': `${svgTilt.rx}deg`,
                  '--map-ry': `${svgTilt.ry}deg`,
                }}
              />
            }
          >
            <IndiaMapScene
              pointerRef={pointerRef}
              hoveredId={hoveredId}
              setHoveredId={setHoveredId}
              labelRefs={labelRefs}
              reducedMotion={prefersReducedMotion}
            />
          </Suspense>
        ) : (
          <IndiaMapSvgFallback
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            reducedMotion={prefersReducedMotion}
            tiltStyle={
              prefersReducedMotion
                ? undefined
                : {
                    '--map-rx': `${svgTilt.rx}deg`,
                    '--map-ry': `${svgTilt.ry}deg`,
                  }
            }
          />
        )}

        {/* Synced crisp pill labels for WebGL 3D scene */}
        {enable3D && (
          <div className="india-map-overlay" aria-label="Metalco Operating Locations">
            {INDIA_LOCATIONS.map((loc) => {
              const leftPct = ((loc.coords[0] - INDIA_VIEWBOX.x) / INDIA_VIEWBOX.width) * 100;
              const topPct = ((loc.coords[1] - INDIA_VIEWBOX.y) / INDIA_VIEWBOX.height) * 100;
              const active = hoveredId === loc.id;
              return (
                <div
                  key={loc.id}
                  ref={(el) => {
                    if (el) labelRefs.current[loc.id] = el;
                  }}
                  className="india-map-anchor"
                  style={{
                    left: `${leftPct.toFixed(2)}%`,
                    top: `${topPct.toFixed(2)}%`,
                  }}
                >
                  <button
                    type="button"
                    className={`india-map-pill india-map-pill--${loc.role} india-map-pill--${loc.labelSide} ${
                      active ? 'india-map-pill--active' : ''
                    }`}
                    onMouseEnter={() => setHoveredId(loc.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(loc.id)}
                    onBlur={() => setHoveredId(null)}
                  >
                    {loc.role !== 'facility' && <span className="india-map-pill__dot" aria-hidden="true" />}
                    <span className="india-map-pill__text">{loc.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div className="india-map-sheen" aria-hidden="true" />
    </motion.div>
  );
}
