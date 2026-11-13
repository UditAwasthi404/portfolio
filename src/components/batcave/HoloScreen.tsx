"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text, Float } from "@react-three/drei";
import * as THREE from "three";
import { useRouter } from "next/navigation";

export type ScreenDef = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  position: [number, number, number];
  rotation: [number, number, number];
  accent: "gold" | "cyan";
};

const GOLD = "#F5C518";
const CYAN = "#5CE1FF";

export default function HoloScreen({
  title,
  subtitle,
  href,
  position,
  rotation,
  accent,
}: ScreenDef) {
  const router = useRouter();
  const frame = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const color = accent === "gold" ? GOLD : CYAN;

  useFrame((state) => {
    if (!frame.current) return;
    const t = state.clock.elapsedTime;
    frame.current.position.y =
      position[1] + Math.sin(t * 0.8 + position[0]) * 0.06;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.15}>
      <group
        ref={frame}
        position={position}
        rotation={rotation}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          router.push(href);
        }}
      >
        {/* Outer bezel */}
        <RoundedBox args={[2.4, 1.55, 0.08]} radius={0.04} smoothness={4}>
          <meshStandardMaterial
            color="#0a0c10"
            metalness={0.85}
            roughness={0.25}
            emissive={color}
            emissiveIntensity={hovered ? 0.35 : 0.12}
          />
        </RoundedBox>

        {/* Glow rim */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[2.55, 1.7]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={hovered ? 0.22 : 0.08}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Screen face */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[2.15, 1.3]} />
          <meshStandardMaterial
            color="#05060a"
            emissive={color}
            emissiveIntensity={hovered ? 0.28 : 0.1}
            metalness={0.4}
            roughness={0.6}
          />
        </mesh>

        {/* Scanline plane */}
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[2.15, 1.3]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.04}
            depthWrite={false}
          />
        </mesh>

        <Text
          position={[-0.9, 0.45, 0.08]}
          fontSize={0.1}
          color={color}
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {`BAT//${title.toUpperCase()}`}
        </Text>

        <Text
          position={[0, 0.05, 0.08]}
          fontSize={0.28}
          color="#F5C518"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.9}
          textAlign="center"
        >
          {title}
        </Text>

        <Text
          position={[0, -0.35, 0.08]}
          fontSize={0.1}
          color="#5CE1FF"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.9}
          textAlign="center"
        >
          {subtitle}
        </Text>

        {hovered && (
          <Text
            position={[0, -0.58, 0.08]}
            fontSize={0.08}
            color={GOLD}
            anchorX="center"
          >
            [ ENTER ]
          </Text>
        )}
      </group>
    </Float>
  );
}
