import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates procedural brushed-aluminium textures:
 * 1. Longitudinal anisotropic brushed grain for extruded walls
 * 2. Precision fly-cut / bandsaw milled texture for cut end-faces
 */
function createMetalTextures() {
  const size = 512;

  // Longitudinal brushed bump + roughness
  const wallCanvas = document.createElement('canvas');
  wallCanvas.width = size;
  wallCanvas.height = size;
  const wCtx = wallCanvas.getContext('2d');
  wCtx.fillStyle = '#808080';
  wCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 4800; i += 1) {
    const y = Math.random() * size;
    const x = Math.random() * size;
    const len = 50 + Math.random() * 210;
    const lum = Math.floor(90 + Math.random() * 95);
    wCtx.strokeStyle = `rgba(${lum}, ${lum}, ${lum}, ${0.09 + Math.random() * 0.14})`;
    wCtx.lineWidth = 0.5 + Math.random() * 1.1;
    wCtx.beginPath();
    wCtx.moveTo(x, y);
    wCtx.lineTo((x + len) % size, y);
    wCtx.stroke();
  }

  const wallBump = new THREE.CanvasTexture(wallCanvas);
  wallBump.wrapS = THREE.RepeatWrapping;
  wallBump.wrapT = THREE.RepeatWrapping;
  wallBump.repeat.set(1.5, 1.5);
  wallBump.anisotropy = 8;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');
  rCtx.fillStyle = '#343434';
  rCtx.fillRect(0, 0, size, size);
  for (let i = 0; i < 3400; i += 1) {
    const y = Math.random() * size;
    const x = Math.random() * size;
    const len = 40 + Math.random() * 160;
    const lum = Math.floor(32 + Math.random() * 78);
    rCtx.strokeStyle = `rgba(${lum}, ${lum}, ${lum}, 0.24)`;
    rCtx.lineWidth = 0.9;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo((x + len) % size, y);
    rCtx.stroke();
  }

  const wallRoughness = new THREE.CanvasTexture(roughCanvas);
  wallRoughness.wrapS = THREE.RepeatWrapping;
  wallRoughness.wrapT = THREE.RepeatWrapping;
  wallRoughness.repeat.set(1.5, 1.5);
  wallRoughness.anisotropy = 8;

  // Milled / bandsaw-cut end-face arc pattern
  const capCanvas = document.createElement('canvas');
  capCanvas.width = size;
  capCanvas.height = size;
  const cCtx = capCanvas.getContext('2d');
  cCtx.fillStyle = '#7e7e7e';
  cCtx.fillRect(0, 0, size, size);
  for (let r = 8; r < size * 0.85; r += 3.5) {
    const lum = Math.floor(105 + Math.sin(r * 0.3) * 28 + Math.random() * 20);
    cCtx.strokeStyle = `rgba(${lum}, ${lum}, ${lum}, 0.16)`;
    cCtx.lineWidth = 0.9;
    cCtx.beginPath();
    cCtx.arc(size * 0.5, size * 0.5, r, 0, Math.PI * 2);
    cCtx.stroke();
  }

  const capBump = new THREE.CanvasTexture(capCanvas);
  capBump.wrapS = THREE.RepeatWrapping;
  capBump.wrapT = THREE.RepeatWrapping;
  capBump.anisotropy = 8;

  return { wallBump, wallRoughness, capBump };
}

/**
 * Primary multi-void 4-T-slot aerospace/industrial structural extrusion profile.
 */
function createMainExtrusionGeometry() {
  const s = new THREE.Shape();
  const w = 1.02;
  const h = 1.02;
  const c = 0.13;
  const slotW = 0.22;
  const slotD = 0.24;
  const neckW = 0.11;

  s.moveTo(-w + c, -h);
  s.lineTo(-neckW, -h);
  s.lineTo(-neckW, -h + 0.08);
  s.lineTo(-slotW, -h + 0.08);
  s.lineTo(-slotW, -h + slotD);
  s.lineTo(slotW, -h + slotD);
  s.lineTo(slotW, -h + 0.08);
  s.lineTo(neckW, -h + 0.08);
  s.lineTo(neckW, -h);
  s.lineTo(w - c, -h);
  s.lineTo(w, -h + c);

  s.lineTo(w, -neckW);
  s.lineTo(w - 0.08, -neckW);
  s.lineTo(w - 0.08, -slotW);
  s.lineTo(w - slotD, -slotW);
  s.lineTo(w - slotD, slotW);
  s.lineTo(w - 0.08, slotW);
  s.lineTo(w - 0.08, neckW);
  s.lineTo(w, neckW);
  s.lineTo(w, h - c);
  s.lineTo(w - c, h);

  s.lineTo(neckW, h);
  s.lineTo(neckW, h - 0.08);
  s.lineTo(slotW, h - 0.08);
  s.lineTo(slotW, h - slotD);
  s.lineTo(-slotW, h - slotD);
  s.lineTo(-slotW, h - 0.08);
  s.lineTo(-neckW, h - 0.08);
  s.lineTo(-neckW, h);
  s.lineTo(-w + c, h);
  s.lineTo(-w, h - c);

  s.lineTo(-w, neckW);
  s.lineTo(-w + 0.08, neckW);
  s.lineTo(-w + 0.08, slotW);
  s.lineTo(-w + slotD, slotW);
  s.lineTo(-w + slotD, -slotW);
  s.lineTo(-w + 0.08, -slotW);
  s.lineTo(-w + 0.08, -neckW);
  s.lineTo(-w, -neckW);
  s.lineTo(-w, -h + c);
  s.closePath();

  const centerHole = new THREE.Path();
  centerHole.absarc(0, 0, 0.25, 0, Math.PI * 2, true);
  s.holes.push(centerHole);

  const corners = [
    [-0.57, -0.57],
    [0.57, -0.57],
    [0.57, 0.57],
    [-0.57, 0.57],
  ];
  corners.forEach(([cx, cy]) => {
    const hole = new THREE.Path();
    const r = 0.135;
    hole.moveTo(cx - r, cy - r);
    hole.lineTo(cx + r, cy - r);
    hole.lineTo(cx + r, cy + r);
    hole.lineTo(cx - r, cy + r);
    hole.closePath();
    s.holes.push(hole);
  });

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 3.3,
    steps: 2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.024,
    bevelSegments: 4,
    curveSegments: 32,
  });
  geom.center();
  return geom;
}

/**
 * Precision C-channel flange profile.
 */
function createChannelGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.44, -0.32);
  s.lineTo(0.44, -0.32);
  s.lineTo(0.44, 0.32);
  s.lineTo(0.3, 0.32);
  s.lineTo(0.3, -0.17);
  s.lineTo(-0.3, -0.17);
  s.lineTo(-0.3, 0.32);
  s.lineTo(-0.44, 0.32);
  s.closePath();

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 2.35,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
  });
  geom.center();
  return geom;
}

/**
 * Precision finned structural heat-sink / architectural I-rail extrusion profile.
 */
function createFinnedRailGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.55, -0.2);
  s.lineTo(0.55, -0.2);
  s.lineTo(0.55, -0.05);
  s.lineTo(0.36, -0.05);
  s.lineTo(0.36, 0.24);
  s.lineTo(0.22, 0.24);
  s.lineTo(0.22, -0.05);
  s.lineTo(0.07, -0.05);
  s.lineTo(0.07, 0.28);
  s.lineTo(-0.07, 0.28);
  s.lineTo(-0.07, -0.05);
  s.lineTo(-0.22, -0.05);
  s.lineTo(-0.22, 0.24);
  s.lineTo(-0.36, 0.24);
  s.lineTo(-0.36, -0.05);
  s.lineTo(-0.55, -0.05);
  s.closePath();

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 2.0,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 3,
  });
  geom.center();
  return geom;
}

/**
 * Subtle metallic ambient micro-dust particles for industrial studio depth.
 */
function createParticlesGeometry(count = 110) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 9.5;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6.0;
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return geom;
}

export default function AluminiumModel({ scrollProgressRef, pointerRef }) {
  const groupRef = useRef(null);
  const channelRef = useRef(null);
  const roundBarRef = useRef(null);
  const finnedRailRef = useRef(null);
  const collarRef = useRef(null);
  const particlesRef = useRef(null);
  const entranceRef = useRef(0);

  const {
    wallBump,
    wallRoughness,
    capBump,
    mainGeometry,
    channelGeometry,
    finnedRailGeometry,
    roundBarGeometry,
    hexBarGeometry,
    collarGeometry,
    particlesGeometry,
    extrusionMaterials,
    secondaryMaterials,
    barMaterial,
    accentRingMaterial,
    particlesMaterial,
  } = useMemo(() => {
    const textures = createMetalTextures();
    const mainGeom = createMainExtrusionGeometry();
    const chanGeom = createChannelGeometry();
    const railGeom = createFinnedRailGeometry();
    const barGeom = new THREE.CylinderGeometry(0.18, 0.18, 2.9, 40);
    const hexGeom = new THREE.CylinderGeometry(0.16, 0.16, 2.25, 6);
    const colGeom = new THREE.TorusGeometry(0.41, 0.03, 20, 64);
    const ptGeom = createParticlesGeometry(110);

    // [0] Milled cut end-face material, [1] Longitudinal brushed wall material
    const capMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef2f6'),
      metalness: 0.96,
      roughness: 0.18,
      bumpMap: textures.capBump,
      bumpScale: 0.005,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.65,
    });

    const wallMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#d9dfe6'),
      metalness: 0.94,
      roughness: 0.25,
      roughnessMap: textures.wallRoughness,
      bumpMap: textures.wallBump,
      bumpScale: 0.009,
      clearcoat: 0.3,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.45,
    });

    const secCapMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#cfd6de'),
      metalness: 0.93,
      roughness: 0.22,
      bumpMap: textures.capBump,
      bumpScale: 0.004,
      envMapIntensity: 1.35,
    });

    const secWallMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#b0b8c2'),
      metalness: 0.92,
      roughness: 0.3,
      roughnessMap: textures.wallRoughness,
      bumpMap: textures.wallBump,
      bumpScale: 0.006,
      envMapIntensity: 1.2,
    });

    const barMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#c5cbd2'),
      metalness: 0.95,
      roughness: 0.2,
      clearcoat: 0.35,
      envMapIntensity: 1.45,
    });

    const accentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#397bba'),
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 0.7,
      clearcoatRoughness: 0.15,
      envMapIntensity: 1.4,
    });

    const ptMat = new THREE.PointsMaterial({
      color: '#a5adb6',
      size: 0.025,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    return {
      ...textures,
      mainGeometry: mainGeom,
      channelGeometry: chanGeom,
      finnedRailGeometry: railGeom,
      roundBarGeometry: barGeom,
      hexBarGeometry: hexGeom,
      collarGeometry: colGeom,
      particlesGeometry: ptGeom,
      extrusionMaterials: [capMat, wallMat],
      secondaryMaterials: [secCapMat, secWallMat],
      barMaterial: barMat,
      accentRingMaterial: accentMat,
      particlesMaterial: ptMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      wallBump.dispose();
      wallRoughness.dispose();
      capBump.dispose();
      mainGeometry.dispose();
      channelGeometry.dispose();
      finnedRailGeometry.dispose();
      roundBarGeometry.dispose();
      hexBarGeometry.dispose();
      collarGeometry.dispose();
      particlesGeometry.dispose();
      extrusionMaterials.forEach((m) => m.dispose());
      secondaryMaterials.forEach((m) => m.dispose());
      barMaterial.dispose();
      accentRingMaterial.dispose();
      particlesMaterial.dispose();
    };
  }, [
    wallBump,
    wallRoughness,
    capBump,
    mainGeometry,
    channelGeometry,
    finnedRailGeometry,
    roundBarGeometry,
    hexBarGeometry,
    collarGeometry,
    particlesGeometry,
    extrusionMaterials,
    secondaryMaterials,
    barMaterial,
    accentRingMaterial,
    particlesMaterial,
  ]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef?.current ?? 0;
    const px = pointerRef?.current?.x ?? state.pointer.x;
    const py = pointerRef?.current?.y ?? state.pointer.y;

    // Frame-rate independent exponential smoothing
    const damp = 1 - Math.exp(-5.5 * delta);
    const enterDamp = 1 - Math.exp(-3.0 * delta);

    // Smooth object entrance
    entranceRef.current = THREE.MathUtils.lerp(entranceRef.current, 1, enterDamp);
    const s = 0.82 + entranceRef.current * 0.18;
    groupRef.current.scale.setScalar(s);

    // Continuous slow rotation + scroll-driven cross-section reveal + pointer tilt
    const targetRotY = -0.58 + t * 0.12 + scrollP * Math.PI * 0.88 + px * 0.28;
    const targetRotX = 0.34 + Math.sin(t * 0.35) * 0.04 + scrollP * 0.36 - py * 0.18;
    const targetRotZ = -0.18 + scrollP * 0.22;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      damp
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      damp
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      damp
    );

    const isMobile = state.size.width < 768;
    const basePosX = isMobile ? 0.1 : 1.15;
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      basePosX - scrollP * 0.35,
      damp
    );
    groupRef.current.position.y = Math.sin(t * 0.82) * 0.06 - scrollP * 0.38;

    // Scroll-choreographed CAD exploded assembly reveal
    const explode = smoothstep(0.08, 0.88, scrollP);

    if (channelRef.current) {
      channelRef.current.position.x = -0.98 - explode * 0.58;
      channelRef.current.position.y = -0.62 - explode * 0.28;
      channelRef.current.position.z = 0.22 + explode * 0.45;
    }

    if (roundBarRef.current) {
      roundBarRef.current.position.x = 0.82 + explode * 0.48;
      roundBarRef.current.position.y = 0.74 + explode * 0.36;
      roundBarRef.current.position.z = -0.32 - explode * 0.45;
    }

    if (finnedRailRef.current) {
      finnedRailRef.current.position.x = -0.78 - explode * 0.42;
      finnedRailRef.current.position.y = 0.88 + explode * 0.38;
      finnedRailRef.current.position.z = -0.4 + explode * 0.3;
    }

    if (collarRef.current) {
      collarRef.current.position.z = 1.48 + explode * 0.65;
      collarRef.current.rotation.z = t * 0.2 + explode * 1.2;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.015;
    }
  });

  return (
    <>
      <points ref={particlesRef} geometry={particlesGeometry} material={particlesMaterial} />

      <group ref={groupRef} position={[1.15, 0, 0]} rotation={[0.34, -0.58, -0.18]}>
        {/* Main Precision Multi-Void 4-T-Slot Extrusion */}
        <mesh geometry={mainGeometry} material={extrusionMaterials} castShadow receiveShadow />

        {/* Interlocking Structural C-Channel */}
        <mesh
          ref={channelRef}
          geometry={channelGeometry}
          material={secondaryMaterials}
          position={[-0.98, -0.62, 0.22]}
          rotation={[0, 0.12, Math.PI / 2]}
          castShadow
          receiveShadow
        />

        {/* Finned Architectural / Thermal Extrusion Rail */}
        <mesh
          ref={finnedRailRef}
          geometry={finnedRailGeometry}
          material={secondaryMaterials}
          position={[-0.78, 0.88, -0.4]}
          rotation={[0, -0.08, -0.42]}
          castShadow
          receiveShadow
        />

        {/* Precision Drawn Round & Hex Bars */}
        <group ref={roundBarRef} position={[0.82, 0.74, -0.32]}>
          <mesh
            geometry={roundBarGeometry}
            material={barMaterial}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
          />
          <mesh
            geometry={hexBarGeometry}
            material={barMaterial}
            position={[0.34, -0.38, 0.35]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
          />
        </group>

        {/* Anodized Industrial Blue Precision Collar */}
        <mesh
          ref={collarRef}
          geometry={collarGeometry}
          material={accentRingMaterial}
          position={[0, 0, 1.48]}
        />
      </group>
    </>
  );
}
