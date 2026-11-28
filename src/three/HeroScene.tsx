import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../motion/tokens';

gsap.registerPlugin(ScrollTrigger);

const brushedMetal = {
  color: '#2c3038',
  metalness: 0.88,
  roughness: 0.24,
};

const darkIron = {
  color: '#1b1d22',
  metalness: 0.8,
  roughness: 0.35,
};

const orangeAccent = {
  color: '#FF5A1F',
  metalness: 0.6,
  roughness: 0.25,
  emissive: '#FF5A1F',
  emissiveIntensity: 0.18,
};

const Dumbbell: React.FC<{ position: [number, number, number]; rotation: [number, number, number] }> = ({
  position,
  rotation,
}) => (
  <group position={position} rotation={rotation}>
    {/* Center bar */}
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.1, 0.1, 2.2, 24]} />
      <meshStandardMaterial {...brushedMetal} />
    </mesh>
    {/* Left plates */}
    <mesh position={[-0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.52, 0.52, 0.18, 32]} />
      <meshStandardMaterial {...darkIron} />
    </mesh>
    <mesh position={[-0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.42, 0.42, 0.14, 32]} />
      <meshStandardMaterial {...brushedMetal} />
    </mesh>
    <mesh position={[-0.63, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.52, 0.03, 12, 32]} />
      <meshStandardMaterial {...orangeAccent} />
    </mesh>
    {/* Right plates */}
    <mesh position={[0.75, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.52, 0.52, 0.18, 32]} />
      <meshStandardMaterial {...darkIron} />
    </mesh>
    <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.42, 0.42, 0.14, 32]} />
      <meshStandardMaterial {...brushedMetal} />
    </mesh>
    <mesh position={[0.63, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <torusGeometry args={[0.52, 0.03, 12, 32]} />
      <meshStandardMaterial {...orangeAccent} />
    </mesh>
  </group>
);

const Kettlebell: React.FC<{ position: [number, number, number]; rotation: [number, number, number] }> = ({
  position,
  rotation,
}) => (
  <group position={position} rotation={rotation}>
    {/* Body */}
    <mesh castShadow>
      <sphereGeometry args={[0.58, 32, 32]} />
      <meshStandardMaterial {...darkIron} />
    </mesh>
    {/* Flat base ring */}
    <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.32, 0.04, 12, 32]} />
      <meshStandardMaterial {...orangeAccent} />
    </mesh>
    {/* Handle */}
    <mesh position={[0, 0.55, 0]}>
      <torusGeometry args={[0.34, 0.09, 16, 32, Math.PI]} />
      <meshStandardMaterial {...brushedMetal} />
    </mesh>
  </group>
);

const WeightPlateMesh: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}> = ({ position, rotation, scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.8, 0.8, 0.14, 36]} />
      <meshStandardMaterial {...darkIron} />
    </mesh>
    {/* Outer rim */}
    <mesh>
      <torusGeometry args={[0.78, 0.05, 14, 36]} />
      <meshStandardMaterial {...brushedMetal} />
    </mesh>
    {/* Center collar */}
    <mesh>
      <torusGeometry args={[0.2, 0.045, 12, 24]} />
      <meshStandardMaterial {...orangeAccent} />
    </mesh>
  </group>
);

const EquipmentCluster: React.FC = () => {
  const clusterRef = useRef<THREE.Group>(null);
  const dumbbellRef = useRef<THREE.Group>(null);
  const kettleRef = useRef<THREE.Group>(null);
  const plateRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const { camera } = useThree();

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let st: ScrollTrigger | undefined;
    if (!prefersReducedMotion()) {
      const heroEl = document.querySelector('.hero-3d-scene')?.closest('section');
      if (heroEl) {
        st = ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgress.current = self.progress;
          },
        });
      }
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      st?.kill();
    };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const reduced = prefersReducedMotion();
    const s = scrollProgress.current;

    if (clusterRef.current) {
      const targetRotY = mouse.current.x * 0.25 + s * 1.4;
      const targetRotX = -mouse.current.y * 0.15 + s * 0.5;
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(clusterRef.current.rotation.y, targetRotY, 0.05);
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(clusterRef.current.rotation.x, targetRotX, 0.05);
      clusterRef.current.position.y = THREE.MathUtils.lerp(clusterRef.current.position.y, s * 2.2, 0.06);
    }

    // Scroll-driven camera dolly
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.2 + s * 3.5, 0.06);

    if (!reduced) {
      if (dumbbellRef.current) {
        dumbbellRef.current.position.y = 0.75 + Math.sin(t * 0.9) * 0.12;
        dumbbellRef.current.rotation.z = 0.35 + Math.cos(t * 0.6) * 0.06;
      }
      if (kettleRef.current) {
        kettleRef.current.position.y = -0.85 + Math.cos(t * 0.8 + 1) * 0.14;
        kettleRef.current.rotation.y = -0.4 + Math.sin(t * 0.5) * 0.08;
      }
      if (plateRef.current) {
        plateRef.current.position.y = -0.1 + Math.sin(t * 0.7 + 2) * 0.1;
        plateRef.current.rotation.z += 0.003;
      }
    }
  });

  return (
    <group ref={clusterRef} position={[0.4, 0, 0]}>
      <group ref={dumbbellRef}>
        <Dumbbell position={[-0.4, 0.75, 0.2]} rotation={[0.25, -0.3, 0.35]} />
      </group>
      <group ref={kettleRef}>
        <Kettlebell position={[0.95, -0.85, -0.2]} rotation={[0.15, -0.4, -0.15]} />
      </group>
      <group ref={plateRef}>
        <WeightPlateMesh position={[-0.95, -0.1, -0.8]} rotation={[0.3, 0.5, 0]} scale={0.95} />
      </group>
    </group>
  );
};

export const HeroScene: React.FC = () => {
  return (
    <div className="hero-3d-scene absolute right-0 top-0 bottom-0 w-full lg:w-1/2 pointer-events-none z-0 opacity-85">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#F5F5F2" castShadow />
        {/* Orange rim light */}
        <pointLight position={[-4, 2, -2]} intensity={3.2} color="#FF5A1F" distance={14} />
        <pointLight position={[3, -3, 2]} intensity={1.2} color="#FF5A1F" distance={10} />
        <EquipmentCluster />
      </Canvas>
    </div>
  );
};
