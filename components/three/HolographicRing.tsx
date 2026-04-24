"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  radius?: number;
  color?: string;
  speed?: number;
  tilt?: number;
}

export default function HolographicRing({
  radius = 3,
  color = "#00d4ff",
  speed = 0.5,
  tilt = 0,
}: Props) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * speed;
    ringRef.current.rotation.x = tilt + Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.02, 8, 100]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}
