"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Stars,
  Float,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

// Silence the Three.js r183+ THREE.Clock deprecation notice triggered internally
// by @react-three/fiber and @react-three/drei when creating their canvas store.
if (
  "setConsoleFunction" in THREE &&
  typeof (THREE as unknown as { setConsoleFunction?: unknown })
    .setConsoleFunction === "function"
) {
  (
    THREE as unknown as {
      setConsoleFunction: (
        fn: (
          type: "log" | "warn" | "error",
          message: string,
          ...params: unknown[]
        ) => void
      ) => void;
    }
  ).setConsoleFunction((type, message, ...params) => {
    if (
      type === "warn" &&
      typeof message === "string" &&
      message.includes("THREE.Clock:")
    ) {
      return;
    }
    console[type](message, ...params);
  });
}

function ToriiGate() {
  return (
    <group position={[0, -0.35, -2.2]}>
      {/* Left Pillar */}
      <mesh position={[-2.1, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.24, 4.4, 24]} />
        <meshStandardMaterial color="#8f1617" roughness={0.5} metalness={0.15} />
      </mesh>
      {/* Left Pillar Base Stone */}
      <mesh position={[-2.1, -0.25, 0]}>
        <cylinderGeometry args={[0.3, 0.36, 0.5, 16]} />
        <meshStandardMaterial color="#1a181d" roughness={0.85} />
      </mesh>

      {/* Right Pillar */}
      <mesh position={[2.1, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.24, 4.4, 24]} />
        <meshStandardMaterial color="#8f1617" roughness={0.5} metalness={0.15} />
      </mesh>
      {/* Right Pillar Base Stone */}
      <mesh position={[2.1, -0.25, 0]}>
        <cylinderGeometry args={[0.3, 0.36, 0.5, 16]} />
        <meshStandardMaterial color="#1a181d" roughness={0.85} />
      </mesh>

      {/* Top Kasagi Beam */}
      <mesh position={[0, 4.05, 0]} castShadow>
        <boxGeometry args={[6.2, 0.28, 0.42]} />
        <meshStandardMaterial color="#151318" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Sub-top Shimaki Beam */}
      <mesh position={[0, 3.82, 0]} castShadow>
        <boxGeometry args={[5.7, 0.22, 0.34]} />
        <meshStandardMaterial color="#a4161a" roughness={0.45} />
      </mesh>

      {/* Lower Nuki Crossbeam */}
      <mesh position={[0, 2.95, 0]} castShadow>
        <boxGeometry args={[5.1, 0.2, 0.26]} />
        <meshStandardMaterial color="#8f1617" roughness={0.5} />
      </mesh>

      {/* Center Tablet (G額束) with Gold Trim */}
      <mesh position={[0, 3.38, 0]}>
        <boxGeometry args={[0.52, 0.72, 0.28]} />
        <meshStandardMaterial
          color="#121015"
          emissive="#e2b857"
          emissiveIntensity={0.25}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

function SakaiKatanaAltar() {
  const bladeRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (bladeRef.current) {
      bladeRef.current.position.y =
        0.55 + Math.sin(elapsedRef.current * 1.4) * 0.05;
    }
  });

  return (
    <group position={[0, -0.4, 1.3]}>
      {/* Stone Altar Base */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <boxGeometry args={[1.9, 0.38, 0.75]} />
        <meshStandardMaterial color="#19181f" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Wooden Sword Stand (Katanakake) */}
      <mesh position={[-0.55, 0.22, 0]}>
        <boxGeometry args={[0.08, 0.55, 0.35]} />
        <meshStandardMaterial color="#0d0b0e" roughness={0.5} />
      </mesh>
      <mesh position={[0.55, 0.22, 0]}>
        <boxGeometry args={[0.08, 0.55, 0.35]} />
        <meshStandardMaterial color="#0d0b0e" roughness={0.5} />
      </mesh>

      {/* Floating / Resting Sakai Storm Katana */}
      <group ref={bladeRef} position={[0, 0.55, 0]} rotation={[0, 0, 0.04]}>
        {/* Saya / Blade */}
        <mesh position={[0.15, 0, 0]}>
          <boxGeometry args={[1.85, 0.055, 0.04]} />
          <meshStandardMaterial
            color="#e8e4dc"
            metalness={0.92}
            roughness={0.14}
            emissive="#e2b857"
            emissiveIntensity={0.15}
          />
        </mesh>
        {/* Tsuba (Handguard) */}
        <mesh position={[-0.78, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.03, 20]} />
          <meshStandardMaterial color="#e2b857" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Tsuka (Handle) */}
        <mesh position={[-1.08, 0, 0]}>
          <boxGeometry args={[0.56, 0.065, 0.05]} />
          <meshStandardMaterial color="#16232e" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function BloodMoon() {
  return (
    <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.25}>
      <mesh position={[0, 3.6, -11]}>
        <sphereGeometry args={[2.65, 48, 48]} />
        <meshBasicMaterial color="#b91c1c" />
      </mesh>
      <mesh position={[0, 3.6, -11.3]}>
        <ringGeometry args={[2.68, 3.35, 64]} />
        <meshBasicMaterial
          color="#e2b857"
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function SwayingPampasField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 420;

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const blades = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 8.5;
      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const scaleY = 0.65 + Math.random() * 0.9;
      const phase = Math.random() * Math.PI * 2;
      arr.push({ x, z, scaleY, phase });
    }
    return arr;
  }, [count]);

  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    blades.forEach((b, i) => {
      dummy.position.set(b.x, -0.6 + b.scaleY * 0.35, b.z);
      const sway = Math.sin(t * 1.8 + b.phase + b.x * 0.3) * 0.22;
      dummy.rotation.set(sway * 0.4, b.phase, sway);
      dummy.scale.set(1, b.scaleY, 1);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <coneGeometry args={[0.025, 0.95, 5]} />
      <meshStandardMaterial
        color="#d7ccb4"
        emissive="#3b2f1e"
        emissiveIntensity={0.25}
        roughness={0.7}
      />
    </instancedMesh>
  );
}

function IslandGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color="#09090d" roughness={0.85} metalness={0.15} />
      </mesh>
      {/* Sacred Gold Circle Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.63, 1.3]}>
        <ringGeometry args={[1.55, 1.62, 64]} />
        <meshBasicMaterial color="#e2b857" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export default function TsushimaSanctuary3D() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <color attach="background" args={["#070709"]} />
        <fog attach="fog" args={["#070709", 5, 20]} />
        <PerspectiveCamera makeDefault position={[0, 1.35, 6.2]} fov={45} />

        <ambientLight intensity={0.35} />
        <directionalLight
          position={[0, 6, -8]}
          intensity={2.4}
          color="#c82829"
        />
        <pointLight position={[0, 2.2, 2.2]} intensity={3.2} color="#e2b857" />
        <pointLight position={[-3.5, 2, 0]} intensity={1.8} color="#c82829" />

        <Stars
          radius={50}
          depth={35}
          count={1800}
          factor={2.5}
          saturation={0}
          fade
          speed={0.4}
        />

        <Sparkles
          count={90}
          scale={[12, 6, 10]}
          size={2.2}
          speed={0.45}
          color="#e2b857"
        />

        <BloodMoon />
        <ToriiGate />
        <SakaiKatanaAltar />
        <SwayingPampasField />
        <IslandGround />

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 2.65}
          maxPolarAngle={Math.PI / 2.05}
          autoRotate
          autoRotateSpeed={0.32}
          target={[0, 0.8, 0]}
        />
      </Canvas>
    </div>
  );
}
