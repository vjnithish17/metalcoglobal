import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  INDIA_CONNECTIONS,
  INDIA_LOCATIONS,
  INDIA_STATES,
  toWorldCoords,
} from '../data/indiaMapData';

// Soft subtle metallic palette cycling across states matching the light silver reference surface
const STATE_SHADES = ['#f1f5f9', '#e8eef5', '#eef3f8', '#e3ebf3', '#f4f7fb'];

function buildStateGeometries() {
  const extrudeSettings = {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 1,
  };

  return INDIA_STATES.map((state, idx) => {
    const shapes = [];
    const borderLines = [];

    for (const ring of state.rings) {
      if (ring.length < 3) continue;
      const shape = new THREE.Shape();
      const linePts = [];

      ring.forEach(([sx, sy], ptIdx) => {
        const [wx, wy] = toWorldCoords(sx, sy, 0);
        if (ptIdx === 0) shape.moveTo(wx, wy);
        else shape.lineTo(wx, wy);
        linePts.push(new THREE.Vector3(wx, wy, 0.162));
      });
      shape.closePath();
      if (linePts.length > 0) linePts.push(linePts[0].clone());

      shapes.push(shape);
      borderLines.push(new THREE.BufferGeometry().setFromPoints(linePts));
    }

    const geometry = new THREE.ExtrudeGeometry(shapes, extrudeSettings);
    const color = STATE_SHADES[idx % STATE_SHADES.length];
    return { id: state.id, geometry, borderLines, color };
  });
}

function TechBackdropRings({ reducedMotion }) {
  const dashedRef = useRef(null);

  const ringGeometries = useMemo(() => {
    const radii = [1.85, 2.75, 3.65, 4.45];
    return radii.map((r) => {
      const pts = [];
      const segments = 96;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * r, Math.sin(theta) * r, -0.22));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    });
  }, []);

  const dashedGeo = useMemo(() => {
    const pts = [];
    const r = 4.08;
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(theta) * r, Math.sin(theta) * r, -0.2));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useEffect(() => {
    return () => {
      ringGeometries.forEach((g) => g.dispose());
      dashedGeo.dispose();
    };
  }, [ringGeometries, dashedGeo]);

  const dashedLine = useMemo(() => {
    const mat = new THREE.LineDashedMaterial({
      color: '#2497c7',
      dashSize: 0.12,
      gapSize: 0.14,
      transparent: true,
      opacity: 0.3,
    });
    const line = new THREE.Line(dashedGeo, mat);
    line.computeLineDistances();
    return line;
  }, [dashedGeo]);

  useEffect(() => {
    return () => {
      dashedLine.material.dispose();
    };
  }, [dashedLine]);

  useFrame((_, delta) => {
    if (reducedMotion || !dashedRef.current) return;
    dashedRef.current.rotation.z += delta * 0.045;
  });

  return (
    <group position={[0.1, -0.25, 0]}>
      {ringGeometries.map((geo, idx) => (
        <lineLoop key={idx} geometry={geo}>
          <lineBasicMaterial
            color="#38a6d3"
            transparent
            opacity={0.14 + (idx % 2) * 0.06}
          />
        </lineLoop>
      ))}
      <primitive ref={dashedRef} object={dashedLine} />
    </group>
  );
}

function ConnectionArc({ fromPos, toPos, primary, index, highlighted, reducedMotion }) {
  const pulseRef = useRef(null);

  const curve = useMemo(() => {
    const start = new THREE.Vector3(fromPos[0], fromPos[1], 0.18);
    const end = new THREE.Vector3(toPos[0], toPos[1], 0.18);
    const dist = start.distanceTo(end);
    const mid = start.clone().lerp(end, 0.5);
    mid.z += Math.min(0.42, 0.14 + dist * 0.14);
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [fromPos, toPos]);

  const tubeGeo = useMemo(
    () => new THREE.TubeGeometry(curve, 36, primary ? 0.016 : 0.011, 8, false),
    [curve, primary]
  );

  useEffect(() => () => tubeGeo.dispose(), [tubeGeo]);

  useFrame(({ clock }) => {
    if (reducedMotion || !pulseRef.current) return;
    const t = (clock.getElapsedTime() * 0.34 + index * 0.23) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial
          color={highlighted ? '#0c7fb0' : primary ? '#1fa2cf' : '#57b9dc'}
          transparent
          opacity={highlighted ? 0.95 : primary ? 0.72 : 0.42}
        />
      </mesh>
      {!reducedMotion && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[primary ? 0.036 : 0.025, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      )}
    </group>
  );
}

function LocationMarker({ location, isHovered, onHover, reducedMotion }) {
  const ringRef = useRef(null);
  const pos = useMemo(
    () => toWorldCoords(location.coords[0], location.coords[1], 0.185),
    [location.coords]
  );

  const isHq = location.role === 'hq';
  const isFacility = location.role === 'facility';

  useFrame(({ clock }) => {
    if (reducedMotion || !ringRef.current) return;
    const t = clock.getElapsedTime();
    const phase = (t * 0.72 + (isHq ? 0 : 0.35)) % 1;
    const scale = 1 + phase * (isHq ? 1.55 : 1.15);
    ringRef.current.scale.set(scale, scale, 1);
    ringRef.current.material.opacity = (1 - phase) * (isHovered ? 0.72 : isHq ? 0.56 : 0.38);
  });

  const pinRadius = isHq ? 0.105 : isFacility ? 0.056 : 0.085;
  const pinColor = isHq ? '#152942' : '#1b99c4';

  return (
    <group position={pos}>
      {/* Animated cyan pulsing ring */}
      <mesh ref={ringRef} position={[0, 0, -0.005]}>
        <ringGeometry args={[pinRadius * 1.05, pinRadius * 1.48, 32]} />
        <meshBasicMaterial
          color={isHq ? '#239cc7' : '#2fb7e0'}
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft steady glow disc */}
      <mesh position={[0, 0, -0.01]}>
        <circleGeometry args={[pinRadius * 1.75, 24]} />
        <meshBasicMaterial
          color={isHq ? '#152942' : '#35b9e3'}
          transparent
          opacity={isHovered ? 0.28 : 0.14}
        />
      </mesh>

      {/* Raised 3D marker cap */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, isHq ? 0.045 : 0.028]}
        scale={isHovered ? 1.18 : 1}
      >
        <cylinderGeometry args={[pinRadius, pinRadius * 1.12, isHq ? 0.075 : 0.05, 24]} />
        <meshStandardMaterial
          color={pinColor}
          metalness={0.35}
          roughness={0.28}
        />
      </mesh>

      {/* Crisp white inner pin core */}
      <mesh position={[0, 0, isHq ? 0.088 : 0.058]}>
        <sphereGeometry args={[pinRadius * 0.44, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Anchored crisp pill label matching reference screenshot */}
      <Html
        position={[0, 0, isHq ? 0.11 : 0.075]}
        zIndexRange={[10, 0]}
        style={{ pointerEvents: 'none' }}
      >
        <div
          className={`india-map-pill india-map-pill--${location.role} india-map-pill--${location.labelSide} ${
            isHovered ? 'india-map-pill--active' : ''
          }`}
          onMouseEnter={() => onHover(location.id)}
          onMouseLeave={() => onHover(null)}
          style={{ pointerEvents: 'auto' }}
        >
          {!isFacility && (
            <span className="india-map-pill__dot" aria-hidden="true" />
          )}
          <span className="india-map-pill__text">{location.label}</span>
        </div>
      </Html>
    </group>
  );
}

function IndiaReliefContent({ pointerRef, hoveredId, setHoveredId, reducedMotion }) {
  const groupRef = useRef(null);
  const sweepLightRef = useRef(null);
  const states = useMemo(() => buildStateGeometries(), []);

  const locationMap = useMemo(() => {
    const map = {};
    for (const loc of INDIA_LOCATIONS) {
      map[loc.id] = toWorldCoords(loc.coords[0], loc.coords[1], 0.18);
    }
    return map;
  }, []);

  useEffect(() => {
    return () => {
      states.forEach((s) => {
        s.geometry.dispose();
        s.borderLines.forEach((l) => l.dispose());
      });
    };
  }, [states]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      if (reducedMotion) {
        groupRef.current.rotation.set(-0.05, 0.02, 0);
        groupRef.current.position.y = 0;
      } else {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const floatY = Math.sin(t * 0.95) * 0.045;
        const targetRx = -0.065 + -py * 0.1 + Math.cos(t * 0.65) * 0.012;
        const targetRy = 0.025 + px * 0.115 + Math.sin(t * 0.52) * 0.016;

        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.08);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRx, 0.08);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRy, 0.08);
      }
    }

    if (sweepLightRef.current && !reducedMotion) {
      sweepLightRef.current.position.x = Math.sin(t * 0.55) * 5.2;
      sweepLightRef.current.position.y = Math.cos(t * 0.42) * 4.2;
    }
  });

  return (
    <>
      <ambientLight intensity={1.08} color="#eef7fc" />
      <directionalLight position={[4, 6, 8]} intensity={1.15} color="#ffffff" />
      <directionalLight position={[-5, -3, 5]} intensity={0.48} color="#8ed5f0" />
      <pointLight
        ref={sweepLightRef}
        position={[2, 2, 4.5]}
        intensity={9.5}
        distance={14}
        decay={1.8}
        color="#d7f3ff"
      />

      <group ref={groupRef}>
        <TechBackdropRings reducedMotion={reducedMotion} />

        {/* Subtle depth shadow halo under floating India plate */}
        <mesh position={[0.08, -0.1, -0.14]}>
          <planeGeometry args={[7.4, 7.6]} />
          <meshBasicMaterial
            color="#467999"
            transparent
            opacity={0.075}
          />
        </mesh>

        {/* Extruded Indian States & UTs */}
        <group>
          {states.map((st) => (
            <group key={st.id}>
              <mesh geometry={st.geometry}>
                <meshPhysicalMaterial
                  color={st.color}
                  metalness={0.22}
                  roughness={0.38}
                  clearcoat={0.42}
                  clearcoatRoughness={0.28}
                />
              </mesh>
              {st.borderLines.map((lineGeo, lineIdx) => (
                <lineLoop key={lineIdx} geometry={lineGeo}>
                  <lineBasicMaterial
                    color="#7f95ab"
                    transparent
                    opacity={0.78}
                  />
                </lineLoop>
              ))}
            </group>
          ))}
        </group>

        {/* Animated Connection Curves */}
        {INDIA_CONNECTIONS.map((conn, idx) => {
          const fromPos = locationMap[conn.from];
          const toPos = locationMap[conn.to];
          if (!fromPos || !toPos) return null;
          const highlighted = hoveredId === conn.from || hoveredId === conn.to;
          return (
            <ConnectionArc
              key={`${conn.from}-${conn.to}`}
              fromPos={fromPos}
              toPos={toPos}
              primary={conn.primary}
              index={idx}
              highlighted={highlighted}
              reducedMotion={reducedMotion}
            />
          );
        })}

        {/* Animated Markers & Labels */}
        {INDIA_LOCATIONS.map((loc) => (
          <LocationMarker
            key={loc.id}
            location={loc}
            isHovered={hoveredId === loc.id}
            onHover={setHoveredId}
            reducedMotion={reducedMotion}
          />
        ))}
      </group>
    </>
  );
}

export default function IndiaMapScene({ pointerRef, hoveredId, setHoveredId, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0.06, -0.18, 11.4], fov: 37, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <IndiaReliefContent
        pointerRef={pointerRef}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
