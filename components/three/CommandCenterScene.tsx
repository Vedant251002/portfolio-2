"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Stars } from "@react-three/drei";
import * as THREE from "three";
import ParticleField from "./ParticleField";
import NeuralNetwork from "./NeuralNetwork";
import FloatingGrid from "./FloatingGrid";
import HolographicRing from "./HolographicRing";

function CameraRig({ mouseX, mouseY }: { mouseX: React.MutableRefObject<number>; mouseY: React.MutableRefObject<number> }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (mouseX.current * 2 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY.current * 1.5 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
    glowRef.current.scale.setScalar(scale * 1.3);
  });

  return (
    <group>
      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.4, 32, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
      {/* Core wireframe sphere */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#00d4ff" wireframe transparent opacity={0.4} />
      </mesh>
      {/* Inner solid */}
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshBasicMaterial color="#001a2e" />
      </mesh>
    </group>
  );
}

interface Props {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
}

export default function CommandCenterScene({ mouseX, mouseY }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 18], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <CameraRig mouseX={mouseX} mouseY={mouseY} />

        {/* Ambient lighting */}
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 0, 0]} intensity={2} color="#00d4ff" distance={20} />
        <pointLight position={[10, 10, -10]} intensity={0.5} color="#7b2fff" distance={30} />
        <pointLight position={[-10, -5, 10]} intensity={0.5} color="#00ff88" distance={30} />

        {/* Stars background */}
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

        {/* Particle field */}
        <ParticleField count={1500} />

        {/* Neural network in center */}
        <NeuralNetwork nodeCount={35} />

        {/* Core sphere */}
        <CoreSphere />

        {/* Holographic rings */}
        <HolographicRing radius={3.5} color="#00d4ff" speed={0.4} tilt={0.3} />
        <HolographicRing radius={4.5} color="#7b2fff" speed={-0.25} tilt={1.0} />
        <HolographicRing radius={5.5} color="#00ff88" speed={0.15} tilt={0.6} />

        {/* Floor grid */}
        <FloatingGrid />

        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}
