import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface Avatar3DProps {
  avatarUrl: string;
}

export const Avatar3D = ({ avatarUrl }: Avatar3DProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create a texture loader manually if useLoader throws CORS issues on some URLs, but useTexture handles it usually.
  // Actually, standard TextureLoader is safer. We'll use a simple state to load it to avoid Suspense issues if not handled.
  
  const textureLoader = new THREE.TextureLoader();
  // We need to allow CORS for GitHub avatar URLs
  textureLoader.setCrossOrigin('anonymous');
  
  const texture = textureLoader.load(avatarUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state) => {
    if (meshRef.current) {
      // Make the object slowly follow the mouse position
      const mouseX = (state.pointer.x * Math.PI) / 6;
      const mouseY = (state.pointer.y * Math.PI) / 6;
      
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, mouseY, 0.1);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouseX, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#915eff" />
      
      <mesh ref={meshRef} scale={3}>
        {/* A rounded box or simple plane. We'll use a sphere or a rounded box. A sphere looks cool for an avatar. */}
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.2}
          metalness={0.1}
          emissive="#915eff"
          emissiveIntensity={0.1}
        />
      </mesh>
    </Float>
  );
};
