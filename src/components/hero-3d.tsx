"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

function Orb() {
  const orbRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      orbRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.25) * 0.2;
      ringRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group>
        {/* Main energy sphere */}
        <mesh ref={orbRef}>
          <icosahedronGeometry args={[1.15, 5]} />
          <MeshDistortMaterial
            color="#00d9ff"
            emissive="#0077aa"
            emissiveIntensity={0.8}
            roughness={0.15}
            metalness={0.8}
            distort={0.32}
            speed={2}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh scale={1.28}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial
            color="#66eaff"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>

        {/* Orbiting rings */}
        <group ref={ringRef}>
          <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
            <torusGeometry args={[1.65, 0.008, 16, 120]} />
            <meshBasicMaterial
              color="#00d9ff"
              transparent
              opacity={0.8}
            />
          </mesh>

          <mesh rotation={[0.8, 0.5, 0.8]}>
            <torusGeometry args={[1.85, 0.006, 16, 120]} />
            <meshBasicMaterial
              color="#8b5cf6"
              transparent
              opacity={0.6}
            />
          </mesh>
        </group>

        {/* Floating energy particles */}
        <Sparkles
          count={90}
          scale={4.5}
          size={2.5}
          speed={0.4}
          color="#7cecff"
        />
      </group>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 3, 3]} intensity={30} color="#00d9ff" />
        <pointLight position={[-3, -2, 2]} intensity={15} color="#8b5cf6" />
        <Orb />
      </Canvas>
    </div>
  );
}