import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Lighting({ scrollProgressRef, pointerRef }) {
  const keyLightRef = useRef(null);
  const blueLightRef = useRef(null);
  const warmLightRef = useRef(null);

  useFrame((_, delta) => {
    const p = scrollProgressRef?.current ?? 0;
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;
    const damp = 1 - Math.exp(-5 * delta);

    if (keyLightRef.current) {
      const targetX = 4.8 + px * 1.6;
      const targetY = 6.8 + py * 1.1;
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        targetX,
        damp
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        targetY,
        damp
      );
      keyLightRef.current.intensity = 3.1 - p * 0.45;
    }

    if (blueLightRef.current) {
      blueLightRef.current.intensity = 5.0 + p * 3.2;
      blueLightRef.current.position.y = 3.2 - p * 2.2;
    }

    if (warmLightRef.current) {
      warmLightRef.current.intensity = 2.4 + Math.sin(p * Math.PI) * 3.0;
      warmLightRef.current.position.x = 4.6 - p * 1.8;
    }
  });

  return (
    <>
      <ambientLight intensity={0.14} color="#c5cbd2" />
      <hemisphereLight args={['#dce2e8', '#090b0e', 0.36]} />

      {/* Crisp overhead key light */}
      <directionalLight
        ref={keyLightRef}
        position={[4.8, 6.8, 5.2]}
        intensity={3.1}
        color="#f4f5f6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />

      {/* Cool industrial blue rim light */}
      <spotLight
        ref={blueLightRef}
        position={[-6.2, 3.2, 3.8]}
        angle={0.52}
        penumbra={0.85}
        intensity={5.0}
        color="#397bba"
      />

      {/* Warm grazing accent light */}
      <pointLight
        ref={warmLightRef}
        position={[4.6, -3.2, 3.2]}
        intensity={2.4}
        distance={15}
        decay={1.8}
        color="#d97736"
      />

      {/* Back edge separation rim */}
      <directionalLight position={[-3.5, -3.5, -6.5]} intensity={1.65} color="#8a96a3" />
    </>
  );
}
