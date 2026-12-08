import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  INDIA_CONNECTIONS,
  INDIA_LOCATIONS,
  INDIA_STATES,
  toWorldCoords,
} from '../data/indiaMapData';

// Bright silver-white metallic palette matching the reference map surface
const STATE_SHADES = ['#f6f9fc', '#eef3f8', '#f2f6fa', '#e8eef4', '#fafcff'];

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
        linePts.push(new THREE.Vector3(wx, wy, 0.163));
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

  const dashedLine = useMemo(() => {
    const mat = new THREE.LineDashedMaterial({
      color: '#2497c7',
      dashSize: 0.14,
      gapSize: 0.14,
      transparent: true,
      opacity: 0.34,
    });
    const line = new THREE.Line(dashedGeo, mat);
    line.computeLineDistances();
    return line;
  }, [dashedGeo]);

  useEffect(() => {
    return () => {
      ringGeometries.forEach((g) => g.dispose());
      dashedGeo.dispose();
      dashedLine.material.dispose();
    };
  }, [ringGeometries, dashedGeo, dashedLine]);

  useFrame((_, delta) => {
    if (reducedMotion || !dashedRef.current) return;
    dashedRef.current.rotation.z += delta * 0.045;
  });

  return (
    <group position={[0.1, -0.15, 0]}>
      {ringGeometries.map((geo, idx) => (
        <lineLoop key={idx} geometry={geo}>
          <lineBasicMaterial
            color="#34a5d3"
            transparent
            opacity={0.16 + (idx % 2) * 0.08}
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
    () => new THREE.TubeGeometry(curve, 36, primary ? 0.017 : 0.011, 8, false),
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
          opacity={highlighted ? 0.96 : primary ? 0.78 : 0.44}
        />
      </mesh>
      {!reducedMotion && (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[primary ? 0.038 : 0.026, 12, 12]} />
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
    const scale = 1 + phase * (isHq ? 1.65 : 1.2);
    ringRef.current.scale.set(scale, scale, 1);
    ringRef.current.material.opacity = (1 - phase) * (isHovered ? 0.75 : isHq ? 0.58 : 0.42);
  });

  const pinRadius = isHq ? 0.115 : isFacility ? 0.062 : 0.092;
  const pinColor = isHq ? '#132842' : '#1898c6';

  return (
    <group
      position={pos}
      onPointerOver={() => onHover(location.id)}
      onPointerOut={() => onHover(null)}
    >
      {/* Animated cyan pulsing ring */}
      <mesh ref={ringRef} position={[0, 0, -0.005]}>
        <ringGeometry args={[pinRadius * 1.05, pinRadius * 1.5, 32]} />
        <meshBasicMaterial
          color={isHq ? '#239cc7' : '#2fb7e0'}
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Soft steady glow disc */}
      <mesh position={[0, 0, -0.01]}>
        <circleGeometry args={[pinRadius * 1.8, 24]} />
        <meshBasicMaterial
          color={isHq ? '#132842' : '#35b9e3'}
          transparent
          opacity={isHovered ? 0.3 : 0.16}
        />
      </mesh>

      {/* Raised 3D marker cap */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, isHq ? 0.048 : 0.03]}
        scale={isHovered ? 1.2 : 1}
      >
        <cylinderGeometry args={[pinRadius, pinRadius * 1.12, isHq ? 0.08 : 0.055, 24]} />
        <meshStandardMaterial
          color={pinColor}
          metalness={0.32}
          roughness={0.26}
        />
      </mesh>

      {/* Crisp white inner pin core */}
      <mesh position={[0, 0, isHq ? 0.095 : 0.062]}>
        <sphereGeometry args={[pinRadius * 0.45, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function IndiaReliefContent({ pointerRef, hoveredId, setHoveredId, labelRefs, reducedMotion }) {
  const groupRef = useRef(null);
  const sweepLightRef = useRef(null);
  const { camera } = useThree();
  const states = useMemo(() => buildStateGeometries(), []);

  const locationMap = useMemo(() => {
    const map = {};
    for (const loc of INDIA_LOCATIONS) {
      map[loc.id] = toWorldCoords(loc.coords[0], loc.coords[1], 0.185);
    }
    return map;
  }, []);

  const scratchVec = useMemo(() => new THREE.Vector3(), []);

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
        groupRef.current.rotation.set(-0.04, 0.02, 0);
        groupRef.current.position.y = 0;
      } else {
        const px = pointerRef.current.x;
        const py = pointerRef.current.y;
        const floatY = Math.sin(t * 0.95) * 0.045;
        const targetRx = -0.055 + -py * 0.095 + Math.cos(t * 0.65) * 0.012;
        const targetRy = 0.02 + px * 0.11 + Math.sin(t * 0.52) * 0.016;

        groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, floatY, 0.08);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRx, 0.08);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRy, 0.08);
      }

      groupRef.current.updateMatrixWorld();

      // Sync crisp 2D DOM pill overlays to exact projected 3D pin positions
      const refs = labelRefs.current;
      if (refs) {
        for (const loc of INDIA_LOCATIONS) {
          const domNode = refs[loc.id];
          if (!domNode) continue;
          const base = locationMap[loc.id];
          const zLift = loc.role === 'hq' ? 0.28 : 0.24;
          scratchVec.set(base[0], base[1], zLift).applyMatrix4(groupRef.current.matrixWorld).project(camera);
          const leftPct = (scratchVec.x * 0.5 + 0.5) * 100;
          const topPct = (-scratchVec.y * 0.5 + 0.5) * 100;
          domNode.style.left = `${leftPct.toFixed(2)}%`;
          domNode.style.top = `${topPct.toFixed(2)}%`;
        }
      }
    }

    if (sweepLightRef.current && !reducedMotion) {
      sweepLightRef.current.position.x = Math.sin(t * 0.55) * 5.2;
      sweepLightRef.current.position.y = Math.cos(t * 0.42) * 4.2;
    }
  });

  return (
    <>
      <ambientLight intensity={1.32} color="#f4faff" />
      <directionalLight position={[4, 6, 9]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-5, -3, 5]} intensity={0.45} color="#8ed5f0" />
      <pointLight
        ref={sweepLightRef}
        position={[2, 2, 4.5]}
        intensity={8.5}
        distance={14}
        decay={1.8}
        color="#dcf5ff"
      />

      <group ref={groupRef}>
        <TechBackdropRings reducedMotion={reducedMotion} />

        {/* Extruded Indian States & UTs */}
        <group>
          {states.map((st) => (
            <group key={st.id}>
              <mesh geometry={st.geometry}>
                <meshPhysicalMaterial
                  color={st.color}
                  metalness={0.18}
                  roughness={0.34}
                  clearcoat={0.4}
                  clearcoatRoughness={0.26}
                />
              </mesh>
              {st.borderLines.map((lineGeo, lineIdx) => (
                <lineLoop key={lineIdx} geometry={lineGeo}>
                  <lineBasicMaterial
                    color="#8aa0b5"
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

        {/* Animated 3D Marker Pins */}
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

export default function IndiaMapScene({ pointerRef, hoveredId, setHoveredId, labelRefs, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [-0.1, -0.02, 13.7], fov: 36, near: 0.1, far: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <IndiaReliefContent
        pointerRef={pointerRef}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        labelRefs={labelRefs}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}
