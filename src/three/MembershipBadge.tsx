import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { prefersReducedMotion } from '../motion/tokens';

const BadgePlate: React.FC = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 1.2) * 0.45;
  });

  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.2, 32]} />
        <meshStandardMaterial color="#252830" metalness={0.88} roughness={0.22} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.92, 0.08, 12, 32]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.65} roughness={0.25} emissive="#FF5A1F" emissiveIntensity={0.25} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.25, 0.06, 12, 24]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.75} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const MembershipBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-12 h-12 pointer-events-none ${className}`}>
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 2.8], fov: 42 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 4]} intensity={1.4} />
      <pointLight position={[-2, -2, 2]} intensity={2} color="#FF5A1F" />
      <BadgePlate />
    </Canvas>
  </div>
);
