"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function FloatingOrb({ position, color, size, speed }: {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
  });

  return (
    <Float speed={speed} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ref} position={position}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          transparent
          opacity={0.15}
          roughness={0.5}
        />
      </mesh>
    </Float>
  );
}

function ParticleCloud({ count = 800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
      sz[i] = Math.random() * 0.03 + 0.01;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        color="#6366f1"
        size={0.04}
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

function GradientPlane() {
  return (
    <mesh position={[0, -6, -5]} rotation={[-Math.PI / 6, 0, 0]}>
      <planeGeometry args={[60, 30, 1, 1]} />
      <meshBasicMaterial color="#0a0a0f" transparent opacity={0.8} />
    </mesh>
  );
}

export default function AmbientScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#6366f1" />
        <pointLight position={[-5, -3, 3]} intensity={0.4} color="#a78bfa" />

        <ParticleCloud count={600} />

        <FloatingOrb position={[-5, 2, -3]} color="#6366f1" size={1.5} speed={0.8} />
        <FloatingOrb position={[6, -1, -5]} color="#a78bfa" size={2} speed={0.5} />
        <FloatingOrb position={[0, 4, -8]} color="#4f46e5" size={2.5} speed={0.3} />
        <FloatingOrb position={[-3, -3, -4]} color="#818cf8" size={1} speed={1} />

        <GradientPlane />
      </Suspense>
    </Canvas>
  );
}
