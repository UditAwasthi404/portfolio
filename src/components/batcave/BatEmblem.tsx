"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Wireframe bat emblem — center of the cave. */
export default function BatEmblem() {
  const ref = useRef<THREE.Group>(null);

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.35);
    s.bezierCurveTo(0.15, 0.4, 0.35, 0.15, 0.55, 0.45);
    s.bezierCurveTo(0.7, 0.1, 0.85, 0.35, 1.1, 0.2);
    s.bezierCurveTo(0.75, -0.05, 0.45, -0.25, 0.2, -0.15);
    s.lineTo(0, -0.35);
    s.lineTo(-0.2, -0.15);
    s.bezierCurveTo(-0.45, -0.25, -0.75, -0.05, -1.1, 0.2);
    s.bezierCurveTo(-0.85, 0.35, -0.7, 0.1, -0.55, 0.45);
    s.bezierCurveTo(-0.35, 0.15, -0.15, 0.4, 0, 0.35);
    return s;
  }, []);

  const geom = useMemo(
    () =>
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
      }),
    [shape]
  );

  const wireGeom = useMemo(
    () => new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false }),
    [shape]
  );

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.25;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <group ref={ref} position={[0, 0.2, -1.2]} scale={1.15}>
      <mesh geometry={geom}>
        <meshStandardMaterial
          color="#05060a"
          emissive="#F5C518"
          emissiveIntensity={0.55}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
      <mesh geometry={wireGeom} scale={1.04} position={[0, 0, -0.02]}>
        <meshBasicMaterial
          color="#F5C518"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>
      <pointLight color="#F5C518" intensity={2.5} distance={8} decay={2} />
      <pointLight
        color="#5CE1FF"
        intensity={1.2}
        distance={6}
        decay={2}
        position={[0, -0.5, 1]}
      />
    </group>
  );
}
