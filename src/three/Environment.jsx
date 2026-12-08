import { Environment, Lightformer } from '@react-three/drei';

/**
 * Procedural high-contrast dark studio environment map.
 * Uses elongated Lightformer softbox strips separated by deep dark studio space
 * so brushed aluminium chamfers and milled faces catch crisp metallic reflections
 * with zero external HDRI network dependencies.
 */
export default function StudioEnvironment() {
  return (
    <Environment resolution={512} frames={1}>
      <color attach="background" args={['#050709']} />

      {/* Overhead primary studio softbox strip */}
      <Lightformer
        form="rect"
        intensity={3.2}
        color="#f4f5f6"
        scale={[14, 2.2, 1]}
        position={[0, 6.5, 1.5]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* Narrow specular kicker for crisp bevel highlights */}
      <Lightformer
        form="rect"
        intensity={4.5}
        color="#ffffff"
        scale={[10, 0.45, 1]}
        position={[1.5, 4.2, 4.5]}
        rotation={[Math.PI / 3, 0, -0.25]}
      />

      {/* Left industrial blue metallic rim strip */}
      <Lightformer
        form="rect"
        intensity={3.4}
        color="#397bba"
        scale={[9, 1.8, 1]}
        position={[-6.5, 1.2, 2.2]}
        rotation={[0, Math.PI / 2, 0]}
      />

      {/* Right warm furnace-amber grazing edge strip */}
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#d97736"
        scale={[7, 1.2, 1]}
        position={[6.5, -1.2, 2.0]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* Rear brushed-silver halo */}
      <Lightformer
        form="ring"
        intensity={1.8}
        color="#c5cbd2"
        scale={7}
        position={[0, 0.5, -6.5]}
      />

      {/* Subtle dark slate floor bounce */}
      <Lightformer
        form="rect"
        intensity={0.35}
        color="#2c3540"
        scale={[12, 12, 1]}
        position={[0, -5.5, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      />
    </Environment>
  );
}
