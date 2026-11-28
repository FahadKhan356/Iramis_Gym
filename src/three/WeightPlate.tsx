import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { dur, ease, prefersReducedMotion } from '../motion/tokens';

gsap.registerPlugin(ScrollTrigger);

const SpinningPlate: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current || prefersReducedMotion()) return;
    groupRef.current.rotation.y += delta * 0.7;
    groupRef.current.rotation.x = Math.sin(performance.now() * 0.001) * 0.18 + 0.25;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.22, 40]} />
        <meshStandardMaterial color="#1f2228" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.16, 0.07, 16, 40]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.6} roughness={0.25} emissive="#FF5A1F" emissiveIntensity={0.2} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.32, 0.06, 14, 28]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
};

export const WeightPlate: React.FC<{ className?: string }> = ({ className = '' }) => {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || prefersReducedMotion()) return;

    gsap.set(el, { opacity: 0, scale: 0.8 });
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(el, { opacity: 1, scale: 1, duration: dur.slow, ease: ease.out });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`w-52 h-52 pointer-events-none ${className}`}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.8], fov: 40 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 4, 4]} intensity={1.4} color="#F5F5F2" />
        <pointLight position={[-3, -1, 2]} intensity={2.5} color="#FF5A1F" />
        <SpinningPlate />
      </Canvas>
    </div>
  );
};
