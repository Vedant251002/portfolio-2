"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";
import * as THREE from "three";

// JobTrackr: Floating Kanban-like cards in 3D
function JobTrackrScene({ color, accentColor }: { color: string; accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
  });

  const cards = [
    { pos: [-2, 1, 0] as [number, number, number], w: 1.2, h: 1.6, label: "Applied" },
    { pos: [0, 0.5, 0.5] as [number, number, number], w: 1.2, h: 1.6, label: "Interview" },
    { pos: [2, 1, 0] as [number, number, number], w: 1.2, h: 1.6, label: "Offer" },
  ];

  return (
    <group ref={groupRef}>
      {cards.map((card, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh position={card.pos}>
            <boxGeometry args={[card.w, card.h, 0.05]} />
            <meshBasicMaterial color={i === 1 ? color : accentColor} transparent opacity={0.15} />
          </mesh>
          {/* Card border */}
          <mesh position={card.pos}>
            <boxGeometry args={[card.w + 0.02, card.h + 0.02, 0.04]} />
            <meshBasicMaterial color={i === 1 ? color : accentColor} wireframe transparent opacity={0.5} />
          </mesh>
          {/* Card items */}
          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[card.pos[0], card.pos[1] + 0.4 - j * 0.35, card.pos[2] + 0.04]}>
              <boxGeometry args={[0.9, 0.08, 0.01]} />
              <meshBasicMaterial color={i === 1 ? color : accentColor} transparent opacity={0.4 - j * 0.1} />
            </mesh>
          ))}
        </Float>
      ))}

      {/* Central AI orb */}
      <Float speed={2} floatIntensity={0.5}>
        <mesh position={[0, -1.5, 0]}>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}

// SchemaVision: ER diagram nodes and edges
function SchemaVisionScene({ color, accentColor }: { color: string; accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  const nodes = [
    { pos: [0, 0, 0] as [number, number, number], size: 0.5 },
    { pos: [-2.5, 1.5, 0] as [number, number, number], size: 0.35 },
    { pos: [2.5, 1.5, 0] as [number, number, number], size: 0.35 },
    { pos: [-2, -1.5, 0.5] as [number, number, number], size: 0.3 },
    { pos: [2, -1.5, 0.5] as [number, number, number], size: 0.3 },
    { pos: [0, 2.5, -0.5] as [number, number, number], size: 0.28 },
  ];

  const edges = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 5], [2, 4],
  ];

  return (
    <group ref={groupRef}>
      {/* Nodes */}
      {nodes.map((node, i) => (
        <Float key={i} speed={1 + i * 0.2} floatIntensity={0.2}>
          <mesh position={node.pos}>
            <boxGeometry args={[node.size * 2, node.size, 0.08]} />
            <meshBasicMaterial color={i === 0 ? color : accentColor} transparent opacity={0.2} />
          </mesh>
          <mesh position={node.pos}>
            <boxGeometry args={[node.size * 2 + 0.02, node.size + 0.02, 0.07]} />
            <meshBasicMaterial color={i === 0 ? color : accentColor} wireframe transparent opacity={0.7} />
          </mesh>
        </Float>
      ))}

      {/* Edges */}
      {edges.map(([a, b], i) => {
        const start = new THREE.Vector3(...nodes[a].pos);
        const end = new THREE.Vector3(...nodes[b].pos);
        const mid = start.clone().lerp(end, 0.5);
        const dir = end.clone().sub(start);
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.normalize()
        );

        return (
          <mesh key={i} position={mid} quaternion={quat}>
            <cylinderGeometry args={[0.01, 0.01, len, 4]} />
            <meshBasicMaterial color={color} transparent opacity={0.3} />
          </mesh>
        );
      })}
    </group>
  );
}

interface Props {
  projectId: string;
  color: string;
  accentColor: string;
}

export default function ProjectScene({ projectId, color, accentColor }: Props) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={1} color={color} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color={accentColor} />

        <Stars radius={50} depth={30} count={800} factor={3} saturation={0} fade speed={0.3} />

        {projectId === "jobtrackr" ? (
          <JobTrackrScene color={color} accentColor={accentColor} />
        ) : (
          <SchemaVisionScene color={color} accentColor={accentColor} />
        )}
      </Suspense>
    </Canvas>
  );
}
