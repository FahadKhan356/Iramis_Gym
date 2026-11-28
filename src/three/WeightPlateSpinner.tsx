import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { prefersReducedMotion } from '../motion/tokens';

const MiniPlate: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current || prefersReducedMotion()) return;
    ref.current.rotation.z -= delta * 2.2;
  });

  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.9, 0.24, 14, 32]} />
      <meshStandardMaterial color="#FF5A1F" metalness={0.75} roughness={0.25} />
    </mesh>
  );
};

export const WeightPlateSpinner: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <div
    style={{ width: size, height: size }}
    className={`inline-block pointer-events-none ${className}`}
    aria-label="Loading"
  >
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3], fov: 42 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 4]} intensity={1.5} />
      <MiniPlate />
    </Canvas>
  </div>
);
