import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import AluminiumModel from './AluminiumModel';
import Lighting from './Lighting';
import StudioEnvironment from './Environment';
import { useUI } from '../context/UIContext';
import heroFallbackImg from '../assets/images/facility/hero-fallback.jpg';
import './HeroScene.css';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CameraRig({ scrollProgressRef, pointerRef }) {
  const { camera } = useThree();
  const lookTargetRef = useRef(new THREE.Vector3(0.75, -0.05, 0));

  useFrame((state, delta) => {
    const p = scrollProgressRef?.current ?? 0;
    const px = pointerRef?.current?.x ?? state.pointer.x;
    const py = pointerRef?.current?.y ?? state.pointer.y;
    const isMobile = state.size.width < 768;
    const damp = 1 - Math.exp(-4.5 * delta);

    const baseX = isMobile ? 0.1 : -0.4;
    const targetX = baseX + Math.sin(p * Math.PI * 0.65) * 1.15 + px * 0.38;
    const targetY = 0.25 - p * 0.42 + py * 0.24;
    const targetZ = (isMobile ? 6.8 : 5.15) - p * 1.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, damp);

    const lookX = isMobile ? 0.1 : 0.72 - p * 0.5;
    const lookY = -0.05 - p * 0.12;
    lookTargetRef.current.x = THREE.MathUtils.lerp(lookTargetRef.current.x, lookX, damp);
    lookTargetRef.current.y = THREE.MathUtils.lerp(lookTargetRef.current.y, lookY, damp);
    camera.lookAt(lookTargetRef.current);
  });

  return null;
}

function StaticHeroFallback() {
  return (
    <div className="hero-scene__fallback">
      <img
        src={heroFallbackImg}
        alt="Precision brushed aluminium extrusion structural profile"
        className="hero-scene__fallback-img"
      />
      <div className="hero-scene__vignette" aria-hidden="true" />
    </div>
  );
}

export default function HeroScene({ scrollProgressRef }) {
  const { shouldRender3D } = useUI();
  const [webglSupported, setWebglSupported] = useState(true);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // Track window pointer coordinates so mouse-follow works seamlessly
  // even when the cursor passes over hero typography or buttons.
  useEffect(() => {
    const handlePointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  if (!shouldRender3D || !webglSupported) {
    return <StaticHeroFallback />;
  }

  return (
    <div className="hero-scene" aria-hidden="true">
      <WebGLErrorBoundary fallback={<StaticHeroFallback />}>
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [-0.4, 0.25, 5.15], fov: 38, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.08;
          }}
        >
          <color attach="background" args={['#101419']} />
          <fog attach="fog" args={['#101419', 7.5, 18]} />

          <Lighting scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />

          <Suspense fallback={null}>
            <StudioEnvironment />
            <AluminiumModel scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
            <ContactShadows
              position={[1.15, -1.75, 0]}
              opacity={0.55}
              scale={9}
              blur={2.2}
              far={3.8}
              color="#000000"
            />
          </Suspense>

          <CameraRig scrollProgressRef={scrollProgressRef} pointerRef={pointerRef} />
        </Canvas>
      </WebGLErrorBoundary>
      <div className="hero-scene__vignette" />
    </div>
  );
}
