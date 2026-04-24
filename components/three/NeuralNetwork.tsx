"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Node {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
}

export default function NeuralNetwork({ nodeCount = 40 }: { nodeCount?: number }) {
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const nodes = useMemo<Node[]>(() => {
    return Array.from({ length: nodeCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      ),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.005,
        (Math.random() - 0.5) * 0.005,
        (Math.random() - 0.5) * 0.005
      ),
    }));
  }, [nodeCount]);

  const connectionDistance = 4;

  useFrame(() => {
    // Update node positions
    nodes.forEach((node) => {
      node.position.add(node.velocity);
      if (Math.abs(node.position.x) > 6) node.velocity.x *= -1;
      if (Math.abs(node.position.y) > 6) node.velocity.y *= -1;
      if (Math.abs(node.position.z) > 6) node.velocity.z *= -1;
    });

    // Update points
    if (pointsRef.current) {
      const posArr = pointsRef.current.geometry.attributes.position.array as Float32Array;
      nodes.forEach((node, i) => {
        posArr[i * 3] = node.position.x;
        posArr[i * 3 + 1] = node.position.y;
        posArr[i * 3 + 2] = node.position.z;
      });
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Update lines
    if (linesRef.current) {
      const linePositions: number[] = [];
      const lineColors: number[] = [];

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = nodes[i].position.distanceTo(nodes[j].position);
          if (dist < connectionDistance) {
            const alpha = 1 - dist / connectionDistance;
            linePositions.push(
              nodes[i].position.x, nodes[i].position.y, nodes[i].position.z,
              nodes[j].position.x, nodes[j].position.y, nodes[j].position.z
            );
            // Cyan to purple gradient based on distance
            lineColors.push(0, alpha * 0.83, alpha, 0, alpha * 0.83, alpha);
          }
        }
      }

      const posFloat = new Float32Array(linePositions);
      const colFloat = new Float32Array(lineColors);
      linesRef.current.geometry.setAttribute("position", new THREE.BufferAttribute(posFloat, 3));
      linesRef.current.geometry.setAttribute("color", new THREE.BufferAttribute(colFloat, 3));
      linesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const initialPositions = useMemo(() => {
    const arr = new Float32Array(nodeCount * 3);
    nodes.forEach((n, i) => {
      arr[i * 3] = n.position.x;
      arr[i * 3 + 1] = n.position.y;
      arr[i * 3 + 2] = n.position.z;
    });
    return arr;
  }, [nodes, nodeCount]);

  return (
    <group>
      {/* Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initialPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#00d4ff" size={0.15} transparent opacity={0.9} sizeAttenuation />
      </points>

      {/* Connections */}
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial vertexColors transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}
