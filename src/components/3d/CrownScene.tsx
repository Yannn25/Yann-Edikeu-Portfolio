"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CrownScene() {
  const groupRef = useRef<THREE.Group>(null);

  // Generate thorn positions and rotations around the main ring
  const thorns = useMemo(() => {
    const items = [];
    const thornCount = 60;
    const radius = 1.2;
    
    for (let i = 0; i < thornCount; i++) {
      const angle = (i / thornCount) * Math.PI * 2;
      
      // Add some randomness to position
      const offset = (Math.random() - 0.5) * 0.3;
      const x = Math.cos(angle) * (radius + offset);
      const z = Math.sin(angle) * (radius + offset);
      const y = (Math.random() - 0.5) * 0.4;
      
      // Random rotation
      const rx = Math.random() * Math.PI;
      const ry = Math.random() * Math.PI;
      const rz = Math.random() * Math.PI;

      // Random scale
      const scale = 0.5 + Math.random() * 0.8;

      items.push({ position: [x, y, z] as [number, number, number], rotation: [rx, ry, rz] as [number, number, number], scale });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle, contemplative rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1 + 0.2;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.15) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#cceeff" />
      <directionalLight position={[-5, -2, -5]} intensity={0.5} color="#5566aa" />
      
      {/* Base twisted branches */}
      <mesh>
        <torusKnotGeometry args={[1.2, 0.04, 200, 16, 3, 7]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          roughness={0.9} 
          metalness={0.1}
          wireframe={false} 
        />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 3, 0]}>
        <torusKnotGeometry args={[1.15, 0.03, 150, 16, 2, 5]} />
        <meshStandardMaterial 
          color="#222222" 
          roughness={0.8} 
          metalness={0.2} 
        />
      </mesh>

      {/* Thorns */}
      {thorns.map((thorn, i) => (
        <mesh 
          key={i} 
          position={thorn.position} 
          rotation={thorn.rotation}
          scale={thorn.scale}
        >
          <coneGeometry args={[0.02, 0.2, 4]} />
          <meshStandardMaterial 
            color="#111111" 
            roughness={0.9} 
            metalness={0.3} 
          />
        </mesh>
      ))}
    </group>
  );
}
