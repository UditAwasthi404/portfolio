"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";

// Suppress @react-three/fiber internal THREE.Clock deprecation warning on three@0.186.1
if (typeof THREE.setConsoleFunction === "function") {
  THREE.setConsoleFunction((type, message, ...params) => {
    if (typeof message === "string" && message.includes("THREE.Clock:")) return;
    if (type === "warn") console.warn(message, ...params);
    else if (type === "error") console.error(message, ...params);
    else console.log(message, ...params);
  });
}

/**
 * Shared Extruded 3D Bat Emblem Geometry (Arkham / Dark Knight silhouette)
 */
export function useBatSymbolGeometry(depth = 0.22, scale = 1) {
  return useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.35 * scale);
    // Right ear
    s.lineTo(0.14 * scale, 0.72 * scale);
    s.lineTo(0.24 * scale, 0.42 * scale);
    // Right upper wing
    s.bezierCurveTo(
      0.75 * scale,
      0.52 * scale,
      1.35 * scale,
      0.85 * scale,
      2.15 * scale,
      0.62 * scale
    );
    // Right outer wingtip
    s.bezierCurveTo(
      1.85 * scale,
      0.22 * scale,
      1.75 * scale,
      -0.12 * scale,
      1.95 * scale,
      -0.38 * scale
    );
    // Right lower wing scallops
    s.quadraticCurveTo(1.32 * scale, -0.1 * scale, 1.05 * scale, -0.48 * scale);
    s.quadraticCurveTo(0.58 * scale, -0.18 * scale, 0.35 * scale, -0.56 * scale);
    // Center tail point
    s.quadraticCurveTo(0.12 * scale, -0.35 * scale, 0, -0.82 * scale);
    // Left lower wing scallops (mirrored)
    s.quadraticCurveTo(-0.12 * scale, -0.35 * scale, -0.35 * scale, -0.56 * scale);
    s.quadraticCurveTo(-0.58 * scale, -0.18 * scale, -1.05 * scale, -0.48 * scale);
    s.quadraticCurveTo(-1.32 * scale, -0.1 * scale, -1.95 * scale, -0.38 * scale);
    // Left outer wingtip
    s.bezierCurveTo(
      -1.75 * scale,
      -0.12 * scale,
      -1.85 * scale,
      0.22 * scale,
      -2.15 * scale,
      0.62 * scale
    );
    // Left upper wing
    s.bezierCurveTo(
      -1.35 * scale,
      0.85 * scale,
      -0.75 * scale,
      0.52 * scale,
      -0.24 * scale,
      0.42 * scale
    );
    // Left ear
    s.lineTo(-0.14 * scale, 0.72 * scale);
    s.closePath();

    return new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.04 * scale,
      bevelThickness: 0.04 * scale,
    });
  }, [depth, scale]);
}

/**
 * 1. 3D ARMORED TUMBLER BATMOBILE ON ROTATING TURNTABLE
 * Multi-part stealth armored vehicle with 6 heavy treaded tires, front dual cannons,
 * angled stealth plates, tinted canopy, and rear jet turbine afterburner.
 */
export function BatmobileTumbler3D({
  position = [0, 0, 0],
  detectiveVision = false,
  onSelect,
}: {
  position?: [number, number, number];
  detectiveVision?: boolean;
  onSelect?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<THREE.Group[]>([]);
  const flameRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const batGeo = useBatSymbolGeometry(0.06, 0.25);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.32;
    }
    wheelRefs.current.forEach((w) => {
      if (w) w.rotation.x = t * 2.2;
    });
    if (flameRef.current) {
      flameRef.current.scale.y = 0.85 + Math.sin(t * 24) * 0.22;
    }
  });

  const armorColor = detectiveVision ? "#082438" : "#12161f";
  const accentColor = detectiveVision ? "#5ce1ff" : "#f5c518";

  const wheelPositions: [number, number, number, number][] = [
    // [x, y, z, radiusScale]
    [-1.15, 0.45, 1.55, 0.85], // Front Left
    [1.15, 0.45, 1.55, 0.85], // Front Right
    [-1.38, 0.58, -1.25, 1.15], // Rear Outer Left
    [-0.92, 0.58, -1.25, 1.15], // Rear Inner Left
    [1.38, 0.58, -1.25, 1.15], // Rear Outer Right
    [0.92, 0.58, -1.25, 1.15], // Rear Inner Right
  ];

  return (
    <group position={position} onClick={onSelect}>
      {/* Mechanical Batcave Hydraulic Turntable Base */}
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <cylinderGeometry args={[3.4, 3.7, 0.24, 48]} />
        <meshStandardMaterial
          color="#0a0d14"
          metalness={0.85}
          roughness={0.25}
          wireframe={detectiveVision}
        />
      </mesh>
      {/* Glowing Turntable Perimeter Ring */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.15, 3.32, 64]} />
        <meshBasicMaterial color={accentColor} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 2.36, 48]} />
        <meshBasicMaterial color="#5ce1ff" transparent opacity={0.5} side={THREE.DoubleSide} />
      </mesh>

      {/* Rotating Batmobile Assembly */}
      <group ref={groupRef} position={[0, 0.05, 0]}>
        {/* Main Lower Armored Chassis */}
        <mesh position={[0, 0.52, 0]} castShadow>
          <boxGeometry args={[1.95, 0.48, 3.8]} />
          <meshStandardMaterial
            color={armorColor}
            metalness={0.88}
            roughness={0.22}
            wireframe={detectiveVision}
          />
        </mesh>

        {/* Angled Stealth Nose Cone */}
        <mesh position={[0, 0.55, 2.05]} rotation={[0.28, 0, 0]} castShadow>
          <boxGeometry args={[1.4, 0.38, 1.2]} />
          <meshStandardMaterial
            color="#191e2b"
            metalness={0.9}
            roughness={0.18}
            wireframe={detectiveVision}
          />
        </mesh>

        {/* Front Left & Right Stealth Fender Wings */}
        <mesh position={[-0.85, 0.68, 1.35]} rotation={[0.18, 0.15, -0.22]} castShadow>
          <boxGeometry args={[0.75, 0.22, 1.65]} />
          <meshStandardMaterial color={armorColor} metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.85, 0.68, 1.35]} rotation={[0.18, -0.15, 0.22]} castShadow>
          <boxGeometry args={[0.75, 0.22, 1.65]} />
          <meshStandardMaterial color={armorColor} metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Armored Cockpit Canopy with Tinted Ballistic Glass */}
        <mesh position={[0, 0.96, 0.15]} rotation={[-0.12, 0, 0]} castShadow>
          <boxGeometry args={[1.25, 0.46, 1.85]} />
          <meshStandardMaterial
            color="#050811"
            metalness={0.95}
            roughness={0.08}
            emissive={detectiveVision ? "#00a8ff" : "#112233"}
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Rear Stealth Dorsal Spoilers / Flaps */}
        <mesh position={[-0.72, 1.12, -1.25]} rotation={[0.35, 0, -0.28]} castShadow>
          <boxGeometry args={[0.62, 0.12, 1.4]} />
          <meshStandardMaterial color="#1d2331" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0.72, 1.12, -1.25]} rotation={[0.35, 0, 0.28]} castShadow>
          <boxGeometry args={[0.62, 0.12, 1.4]} />
          <meshStandardMaterial color="#1d2331" metalness={0.88} roughness={0.22} />
        </mesh>

        {/* Dual Front Vulcan Cannon Barrels */}
        <mesh position={[-0.42, 0.52, 2.55]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.9, 16]} />
          <meshStandardMaterial color="#3a4358" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0.42, 0.52, 2.55]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.9, 16]} />
          <meshStandardMaterial color="#3a4358" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* LED Tactical Headlight Strips */}
        <mesh position={[-0.62, 0.58, 2.48]}>
          <boxGeometry args={[0.36, 0.06, 0.06]} />
          <meshBasicMaterial color="#5ce1ff" />
        </mesh>
        <mesh position={[0.62, 0.58, 2.48]}>
          <boxGeometry args={[0.36, 0.06, 0.06]} />
          <meshBasicMaterial color="#5ce1ff" />
        </mesh>

        {/* Rear Jet Turbine Thruster Housing */}
        <mesh position={[0, 0.62, -2.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.42, 0.52, 0.55, 24]} />
          <meshStandardMaterial color="#252b3b" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Glowing Jet Afterburner Cone */}
        <mesh
          ref={flameRef}
          position={[0, 0.62, -2.55]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <coneGeometry args={[0.34, 0.95, 24]} />
          <meshBasicMaterial
            color={detectiveVision ? "#5ce1ff" : "#ff8c1a"}
            transparent
            opacity={0.82}
          />
        </mesh>

        {/* Gold Bat Crest on Hood */}
        <mesh
          geometry={batGeo}
          position={[0, 0.78, 1.45]}
          rotation={[-Math.PI / 2 + 0.25, 0, 0]}
        >
          <meshStandardMaterial
            color="#f5c518"
            emissive="#f5c518"
            emissiveIntensity={0.45}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* 6 Heavy Treaded Wheels with Gold/Cyan Hub Rims */}
        {wheelPositions.map(([wx, wy, wz, scale], idx) => (
          <group
            key={idx}
            position={[wx, wy, wz]}
            ref={(el) => {
              if (el) wheelRefs.current[idx] = el;
            }}
          >
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.48 * scale, 0.48 * scale, 0.42, 24]} />
              <meshStandardMaterial color="#0b0d12" roughness={0.85} metalness={0.2} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.26 * scale, 0.26 * scale, 0.44, 12]} />
              <meshStandardMaterial
                color={accentColor}
                metalness={0.9}
                roughness={0.2}
                emissive={accentColor}
                emissiveIntensity={0.25}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/**
 * 2. 3D BAT-SIGNAL ROOFTOP SEARCHLIGHT + VOLUMETRIC BEAM + FLOATING SKY EMBLEM
 */
export function BatSignalSearchlight3D({
  position = [0, 0, 0],
  active = true,
  onToggle,
}: {
  position?: [number, number, number];
  active?: boolean;
  onToggle?: () => void;
}) {
  const beamRef = useRef<THREE.Group>(null);
  const skyBatRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const batGeo = useBatSymbolGeometry(0.08, 0.38);
  const skyBatGeo = useBatSymbolGeometry(0.18, 1.35);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (beamRef.current) {
      beamRef.current.rotation.y = Math.sin(t * 0.45) * 0.18;
    }
    if (skyBatRef.current) {
      skyBatRef.current.position.y = 9.2 + Math.sin(t * 1.4) * 0.25;
    }
  });

  return (
    <group position={position} onClick={onToggle}>
      {/* Steel U-Bracket Pedestal */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.9, 1.15, 0.6, 24]} />
        <meshStandardMaterial color="#151922" metalness={0.85} roughness={0.3} />
      </mesh>

      <group ref={beamRef} position={[0, 1.1, 0]} rotation={[-0.55, 0, 0]}>
        {/* Searchlight Drum Housing */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.78, 0.72, 1.25, 32]} />
          <meshStandardMaterial color="#1c222e" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Illuminated Glass Lens */}
        <mesh position={[0, 0, -0.64]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.05, 32]} />
          <meshBasicMaterial color={active ? "#fff5b8" : "#222938"} />
        </mesh>

        {/* Bat Stencil Mounted on Lens */}
        <mesh geometry={batGeo} position={[0, 0, -0.68]} rotation={[0, Math.PI, 0]}>
          <meshStandardMaterial color="#07090e" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Volumetric Searchlight Cone */}
        {active && (
          <mesh position={[0, 0, -6.5]} rotation={[-Math.PI / 2, 0, 0]}>
            <coneGeometry args={[3.4, 12.5, 32, 1, true]} />
            <meshBasicMaterial
              color="#f5c518"
              transparent
              opacity={0.13}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        )}
      </group>

      {/* Projected 3D Golden Bat Emblem in the Clouds Above */}
      {active && (
        <group position={[0, 0, -5.2]}>
          <mesh ref={skyBatRef} geometry={skyBatGeo} position={[0, 9.2, 0]}>
            <meshStandardMaterial
              color="#f5c518"
              emissive="#f5c518"
              emissiveIntensity={1.6}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <pointLight position={[0, 9.0, 0.5]} color="#f5c518" intensity={6} distance={18} />
        </group>
      )}
    </group>
  );
}

/**
 * 3. 3D ARMORED BATSUIT & COWL IN CRYO/STASIS GLASS VAULT
 */
export function BatsuitArmoryVault3D({
  position = [0, 0, 0],
  detectiveVision = false,
  onSelect,
}: {
  position?: [number, number, number];
  detectiveVision?: boolean;
  onSelect?: () => void;
}) {
  const suitRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const chestBatGeo = useBatSymbolGeometry(0.05, 0.24);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (suitRef.current) {
      suitRef.current.rotation.y = Math.sin(t * 0.6) * 0.35;
    }
    if (ringRef.current) {
      ringRef.current.position.y = 1.6 + Math.sin(t * 1.8) * 1.25;
      ringRef.current.rotation.z = t * 1.5;
    }
  });

  return (
    <group position={position} onClick={onSelect}>
      {/* Vault Base Pedestal */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[1.45, 1.65, 0.3, 32]} />
        <meshStandardMaterial color="#0b0f18" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Top Vault Cap */}
      <mesh position={[0, 3.65, 0]}>
        <cylinderGeometry args={[1.55, 1.45, 0.25, 32]} />
        <meshStandardMaterial color="#0b0f18" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Transparent Cylindrical Stasis Glass Tube */}
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[1.38, 1.38, 3.2, 32, 1, true]} />
        <meshStandardMaterial
          color="#5ce1ff"
          transparent
          opacity={0.12}
          metalness={0.9}
          roughness={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Scanning Laser Ring */}
      <mesh ref={ringRef} position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.32, 0.025, 16, 48]} />
        <meshBasicMaterial color={detectiveVision ? "#5ce1ff" : "#f5c518"} />
      </mesh>

      {/* Sculpted 3D Armored Batsuit Bust & Cowl */}
      <group ref={suitRef} position={[0, 0.45, 0]}>
        {/* Armored Torso / Kevlar Chest */}
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.58, 0.42, 1.35, 8]} />
          <meshStandardMaterial
            color="#151924"
            metalness={0.88}
            roughness={0.24}
            wireframe={detectiveVision}
          />
        </mesh>

        {/* Broad Armored Pauldrons (Shoulders) */}
        <mesh position={[-0.72, 1.82, 0]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.48, 0.36, 0.55]} />
          <meshStandardMaterial color="#1c2230" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.72, 1.82, 0]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.48, 0.36, 0.55]} />
          <meshStandardMaterial color="#1c2230" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Gold Bat Insignia on Chest Plate */}
        <mesh geometry={chestBatGeo} position={[0, 1.62, 0.52]}>
          <meshStandardMaterial
            color="#f5c518"
            emissive="#f5c518"
            emissiveIntensity={0.6}
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>

        {/* Gold Tactical Utility Belt with Capsules */}
        <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.44, 0.07, 12, 24]} />
          <meshStandardMaterial
            color="#f5c518"
            emissive="#f5c518"
            emissiveIntensity={0.3}
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Sculpted Batman Cowl Head */}
        <mesh position={[0, 2.35, 0.04]}>
          <boxGeometry args={[0.42, 0.48, 0.46]} />
          <meshStandardMaterial color="#0d1017" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Pointed Bat Ears */}
        <mesh position={[-0.16, 2.82, 0]} rotation={[0, 0, 0.06]}>
          <coneGeometry args={[0.07, 0.52, 6]} />
          <meshStandardMaterial color="#0d1017" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0.16, 2.82, 0]} rotation={[0, 0, -0.06]}>
          <coneGeometry args={[0.07, 0.52, 6]} />
          <meshStandardMaterial color="#0d1017" metalness={0.95} roughness={0.15} />
        </mesh>
        {/* Glowing White/Cyan Detective Mode Eyes */}
        <mesh position={[-0.1, 2.38, 0.28]} rotation={[0, 0, -0.22]}>
          <boxGeometry args={[0.11, 0.035, 0.02]} />
          <meshBasicMaterial color="#5ce1ff" />
        </mesh>
        <mesh position={[0.1, 2.38, 0.28]} rotation={[0, 0, 0.22]}>
          <boxGeometry args={[0.11, 0.035, 0.02]} />
          <meshBasicMaterial color="#5ce1ff" />
        </mesh>

        {/* Sweeping Obsidian Cape */}
        <mesh position={[0, 1.25, -0.35]} rotation={[0.12, 0, 0]}>
          <coneGeometry args={[0.95, 2.2, 7, 1, true]} />
          <meshStandardMaterial
            color="#07090f"
            roughness={0.65}
            metalness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 4. 3D CURVED MULTI-MONITOR BATCOMPUTER COMMAND RIG
 */
export function BatcomputerCommandRig3D({
  position = [0, 0, 0],
  activeProjectTitle = "ZYNON",
  onSelect,
}: {
  position?: [number, number, number];
  activeProjectTitle?: string;
  onSelect?: () => void;
}) {
  const radarRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const batGeo = useBatSymbolGeometry(0.12, 0.55);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (radarRef.current) {
      radarRef.current.rotation.y = t * 0.7;
    }
  });

  const screenPanels: {
    pos: [number, number, number];
    rot: [number, number, number];
    size: [number, number];
    color: string;
  }[] = [
    // Center Main Screen
    { pos: [0, 2.5, 0], rot: [0, 0, 0], size: [3.2, 1.75], color: "#f5c518" },
    // Left Wing Screens
    { pos: [-2.85, 2.5, 0.65], rot: [0, 0.42, 0], size: [2.1, 1.45], color: "#5ce1ff" },
    { pos: [-2.85, 0.9, 0.65], rot: [-0.1, 0.42, 0], size: [2.1, 1.2], color: "#5ce1ff" },
    // Right Wing Screens
    { pos: [2.85, 2.5, 0.65], rot: [0, -0.42, 0], size: [2.1, 1.45], color: "#5ce1ff" },
    { pos: [2.85, 0.9, 0.65], rot: [-0.1, -0.42, 0], size: [2.1, 1.2], color: "#f5c518" },
    // Overhead Telemetry Screen
    { pos: [0, 4.15, 0.25], rot: [0.22, 0, 0], size: [2.8, 0.95], color: "#ff2a4b" },
  ];

  return (
    <group position={position} onClick={onSelect}>
      {/* Batcomputer Console Desk & Holo-Projector Table */}
      <mesh position={[0, 0.35, 1.25]}>
        <cylinderGeometry args={[1.65, 1.95, 0.7, 8]} />
        <meshStandardMaterial color="#0c1018" metalness={0.88} roughness={0.22} />
      </mesh>

      {/* Spinning 3D Holographic Bat Emblem & Radar Rings above Console */}
      <group ref={radarRef} position={[0, 1.25, 1.25]}>
        <mesh geometry={batGeo}>
          <meshStandardMaterial
            color="#5ce1ff"
            emissive="#5ce1ff"
            emissiveIntensity={1.2}
            wireframe
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.1, 1.16, 48]} />
          <meshBasicMaterial color="#f5c518" side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Curved Array of 6 Holographic Monitors */}
      {screenPanels.map((s, idx) => (
        <group key={idx} position={s.pos} rotation={s.rot}>
          {/* Metallic Frame */}
          <mesh>
            <boxGeometry args={[s.size[0] + 0.12, s.size[1] + 0.12, 0.08]} />
            <meshStandardMaterial color="#141924" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Glowing Display Surface */}
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={s.size} />
            <meshStandardMaterial
              color="#050a14"
              emissive={s.color}
              emissiveIntensity={0.22}
              metalness={0.5}
              roughness={0.1}
            />
          </mesh>
          {/* Neon Border Line */}
          <mesh position={[0, s.size[1] / 2 - 0.04, 0.06]}>
            <planeGeometry args={[s.size[0] - 0.1, 0.03]} />
            <meshBasicMaterial color={s.color} />
          </mesh>
        </group>
      ))}

      {/* Minimal HUD Label on Center Monitor */}
      <Html position={[0, 2.5, 0.12]} center distanceFactor={10}>
        <div className="pointer-events-none select-none px-4 py-2 bg-[#040811]/90 border border-[#f5c518]/60 text-center min-w-[180px]">
          <div className="text-[9px] font-mono tracking-[0.28em] text-[#5ce1ff] uppercase">
            BATCOMPUTER ACTIVE TARGET
          </div>
          <div className="font-display text-sm tracking-[0.22em] text-[#f5c518] uppercase mt-0.5">
            {activeProjectTitle}
          </div>
        </div>
      </Html>
    </group>
  );
}

/**
 * 5. 3D SPINNING RAZOR BATARANG SHOWCASE
 */
export function Batarang3D({
  position = [0, 0, 0],
  scale = 1,
  color = "#f5c518",
}: {
  position?: [number, number, number];
  scale?: number;
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const batGeo = useBatSymbolGeometry(0.1, scale);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    if (ref.current) {
      ref.current.rotation.y = elapsedRef.current * 1.8;
      ref.current.rotation.z = Math.sin(elapsedRef.current * 1.2) * 0.15;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh ref={ref} geometry={batGeo} position={position}>
        <meshStandardMaterial
          color="#1a202c"
          emissive={color}
          emissiveIntensity={0.45}
          metalness={0.95}
          roughness={0.12}
        />
      </mesh>
    </Float>
  );
}

/**
 * 6. 3D INSTANCED SWARM OF FLYING BATS CIRCLING THE BATCAVE
 */
export function BatSwarm3D({ count = 90 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const batGeo = useBatSymbolGeometry(0.03, 0.12);
  const elapsedRef = useRef(0);

  const bats = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        radius: 6 + ((i * 17) % 16),
        height: 4 + ((i * 13) % 11),
        speed: 0.35 + ((i * 7) % 10) * 0.06,
        phase: (i * Math.PI * 2) / count,
        scale: 0.65 + ((i * 5) % 7) * 0.12,
      });
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;

    for (let i = 0; i < count; i++) {
      const b = bats[i];
      const angle = b.phase + t * b.speed;
      dummy.position.set(
        Math.cos(angle) * b.radius,
        b.height + Math.sin(t * 3 + b.phase) * 0.6,
        Math.sin(angle) * b.radius
      );
      dummy.rotation.set(
        Math.sin(t * 12 + b.phase) * 0.35,
        -angle,
        Math.cos(t * 10 + b.phase) * 0.25
      );
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[batGeo, undefined, count]}>
      <meshStandardMaterial
        color="#090c12"
        emissive="#f5c518"
        emissiveIntensity={0.25}
        roughness={0.4}
      />
    </instancedMesh>
  );
}
