import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Preload } from '@react-three/drei';
import * as THREE from 'three';

function generateSpherePoints(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const r = radius * Math.cbrt(Math.random());

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return positions;
}

// Floating grid lines for a cyberpunk look
const CyberGrid = () => {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = -Math.PI / 3;
      gridRef.current.position.y = -0.8;
      gridRef.current.position.z -= delta * 0.05;
      if (gridRef.current.position.z < -1) gridRef.current.position.z = 0;
    }
  });

  return (
    <group ref={gridRef}>
      <gridHelper args={[4, 20, '#00f0ff', '#1a1a3e']} />
    </group>
  );
};

// Floating particles
const Particles = (props: any) => {
  const ref = useRef<any>(null);
  const positions = useMemo(() => generateSpherePoints(1500, 1.2), []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 12;
      ref.current.rotation.y -= delta / 18;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 6]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
};

// Secondary warm particles
const WarmParticles = (props: any) => {
  const ref = useRef<any>(null);
  const positions = useMemo(() => generateSpherePoints(800, 1.0), []);

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta / 20;
      ref.current.rotation.y -= delta / 25;
    }
  });

  return (
    <group rotation={[0, 0, -Math.PI / 5]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#a855f7"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => {
  return (
    <div className="w-full h-auto absolute inset-0 z-[-1]">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Particles />
          <WarmParticles />
          <CyberGrid />
          <ambientLight intensity={0.1} />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};
