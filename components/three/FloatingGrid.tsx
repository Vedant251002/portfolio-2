"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FloatingGrid() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    gridRef.current.position.z = (state.clock.elapsedTime * 0.5) % 2;
  });

  return (
    <group position={[0, -8, 0]} rotation={[0, 0, 0]}>
      <gridHelper
        ref={gridRef}
        args={[80, 40, "#00d4ff", "#001a2e"]}
      />
    </group>
  );
}
