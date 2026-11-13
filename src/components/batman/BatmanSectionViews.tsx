"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import Image from "next/image";
import {
  allProjects,
  getMythicProjects,
  type EnrichedProject,
} from "@/lib/projects";
import { siteConfig } from "@/lib/config";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import {
  BatmobileTumbler3D,
  BatSignalSearchlight3D,
  BatsuitArmoryVault3D,
  BatcomputerCommandRig3D,
  Batarang3D,
  BatSwarm3D,
  useBatSymbolGeometry,
} from "./BatmanModels3D";
import {
  ArrowUpRight,
  Compass,
  Shield,
  Radar,
  Sparkles,
  Code2,
  Globe,
  Mail,
  Eye,
  Flame,
  Crosshair,
  Cpu,
  Terminal,
  Zap,
} from "lucide-react";

/* ============================================================================
 * 1. BATMAN MAP VIEW (/map) — 3D GOTHAM SONAR CITY SKYLINE + 16 TOWER BEACONS
 * ==========================================================================*/
function GothamCityGrid3D({
  projects,
  selectedSlug,
  onSelect,
  detectiveVision,
}: {
  projects: EnrichedProject[];
  selectedSlug: string;
  onSelect: (p: EnrichedProject) => void;
  detectiveVision: boolean;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (pulseRef.current) {
      const s = 1 + ((t * 4) % 18);
      pulseRef.current.scale.set(s, s, 1);
    }
  });

  return (
    <group>
      {/* Gotham Bay Water Plane */}
      <mesh position={[0, -0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#030710" metalness={0.9} roughness={0.2} />
      </mesh>
      <gridHelper args={[36, 36, "#5ce1ff", "#0a192f"]} position={[0, -0.15, 0]} />

      {/* Expanding Sonar Radar Ring */}
      <mesh ref={pulseRef} position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.02, 64]} />
        <meshBasicMaterial color="#5ce1ff" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      {/* 3 Gotham Islands Base Plates (Bleake, Miagani, Founders) */}
      {[
        { pos: [-7, 0, -2] as [number, number, number], size: [9, 0.35, 14] as [number, number, number] },
        { pos: [0, 0, 1] as [number, number, number], size: [8, 0.35, 16] as [number, number, number] },
        { pos: [7.5, 0, -1] as [number, number, number], size: [9, 0.35, 15] as [number, number, number] },
      ].map((isl, idx) => (
        <mesh key={idx} position={isl.pos}>
          <boxGeometry args={isl.size} />
          <meshStandardMaterial
            color="#0b1322"
            metalness={0.85}
            roughness={0.3}
            wireframe={detectiveVision}
          />
        </mesh>
      ))}

      {/* 16 Interactive 3D Gotham Skyscraper Beacons (One per Project) */}
      {projects.map((p, idx) => {
        const col = idx % 4;
        const row = Math.floor(idx / 4);
        const x = (col - 1.5) * 5.2 + (row % 2 === 0 ? -0.6 : 0.6);
        const z = (row - 1.5) * 3.8;
        const height = p.taleType === "mythic" ? 4.2 : 2.5 + (idx % 3) * 0.7;
        const isSelected = p.slug === selectedSlug;
        const color = isSelected
          ? "#f5c518"
          : p.taleType === "mythic"
          ? "#ff2a4b"
          : "#5ce1ff";

        return (
          <group
            key={p.slug}
            position={[x, 0.2, z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(p);
            }}
          >
            {/* Skyscraper Tower Mesh */}
            <mesh position={[0, height / 2, 0]}>
              <boxGeometry args={[1.25, height, 1.25]} />
              <meshStandardMaterial
                color={isSelected ? "#1e293b" : "#0b1528"}
                emissive={color}
                emissiveIntensity={isSelected ? 0.55 : 0.18}
                metalness={0.9}
                roughness={0.18}
                wireframe={detectiveVision}
              />
            </mesh>

            {/* Rooftop Beacon Spire */}
            <mesh position={[0, height + 0.5, 0]}>
              <cylinderGeometry args={[0.04, 0.08, 1.0, 12]} />
              <meshBasicMaterial color={color} />
            </mesh>

            {/* Floating 3D Marker Diamond */}
            <Float speed={3} floatIntensity={0.4}>
              <mesh position={[0, height + 1.35, 0]}>
                <octahedronGeometry args={[isSelected ? 0.42 : 0.26, 0]} />
                <meshBasicMaterial color={color} />
              </mesh>
            </Float>

            {/* Compact Label on Selected Tower */}
            {isSelected && (
              <Html position={[0, height + 2.3, 0]} center distanceFactor={14}>
                <div className="px-3 py-1.5 bg-[#03050a]/95 border border-[#f5c518] text-center whitespace-nowrap">
                  <div className="text-[9px] font-mono tracking-[0.22em] text-[#5ce1ff] uppercase">
                    LOCKED TARGET
                  </div>
                  <div className="font-display text-xs tracking-[0.18em] text-[#f5c518] uppercase">
                    {p.title}
                  </div>
                </div>
              </Html>
            )}
          </group>
        );
      })}

      <BatSwarm3D count={55} />
    </group>
  );
}

export function BatmanMapView() {
  const { detectiveVision, toggleDetectiveVision, playSonarPulse } = useTsushima();
  const [selected, setSelected] = useState<EnrichedProject>(allProjects[0]);

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5]">
      <div className="relative w-full h-[86vh] min-h-[640px] border-b border-[#5ce1ff]/30 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image
            src="/batman/batman-gotham-map.jpg"
            alt="Gotham Sonar Grid"
            fill
            className="object-cover"
          />
        </div>

        <Canvas camera={{ position: [0, 13.5, 18.5], fov: 44 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 20, 10]} intensity={1.5} color="#5ce1ff" />
          <pointLight position={[0, 8, 0]} intensity={3} color="#f5c518" />
          <GothamCityGrid3D
            projects={allProjects}
            selectedSlug={selected.slug}
            onSelect={(p) => {
              setSelected(p);
              playSonarPulse();
            }}
            detectiveVision={detectiveVision}
          />
          <OrbitControls enablePan={false} minDistance={8} maxDistance={28} />
        </Canvas>

        {/* Top Left Title */}
        <div className="absolute top-6 left-6 z-20 pointer-events-none">
          <div className="px-3 py-1 bg-black/80 border border-[#5ce1ff]/50 text-[#5ce1ff] font-mono text-[10px] tracking-[0.28em] uppercase inline-block">
            3D GOTHAM SONAR SATELLITE · CLICK ANY 3D TOWER
          </div>
          <h1 className="font-display text-2xl md:text-4xl tracking-[0.18em] text-white uppercase mt-2">
            GOTHAM <span className="text-[#5ce1ff]">TACTICAL GRID</span>
          </h1>
        </div>

        {/* Top Right X-Ray Button */}
        <div className="absolute top-6 right-6 z-20">
          <button
            type="button"
            onClick={toggleDetectiveVision}
            className="px-3.5 py-2 border border-[#5ce1ff] bg-black/80 text-[#5ce1ff] font-mono text-[10px] tracking-[0.22em] uppercase"
          >
            WIREFRAME SONAR: {detectiveVision ? "ON" : "OFF"}
          </button>
        </div>

        {/* Bottom Selected Tower Card */}
        <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-4 pointer-events-none">
          <div className="pointer-events-auto flex flex-wrap gap-1.5 bg-black/85 border border-white/15 p-2 max-w-2xl">
            {allProjects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  setSelected(p);
                  playSonarPulse();
                }}
                className={`px-2.5 py-1 text-[9px] font-mono tracking-[0.18em] uppercase border transition-all ${
                  selected.slug === p.slug
                    ? "border-[#f5c518] bg-[#f5c518] text-[#03050a] font-bold"
                    : "border-white/10 text-[#8a99ad] hover:text-white"
                }`}
              >
                {String(i + 1).padStart(2, "0")} · {p.title}
              </button>
            ))}
          </div>

          <div className="pointer-events-auto flex items-center gap-4 bg-[#050a14]/95 border border-[#f5c518] p-4 max-w-md w-full">
            <div className="relative w-24 h-20 shrink-0 border border-white/15 overflow-hidden">
              <Image
                src={selected.bannerImage}
                alt={selected.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[9px] font-mono tracking-[0.22em] text-[#5ce1ff] uppercase">
                {selected.locationName}
              </div>
              <div className="font-display text-lg tracking-[0.16em] text-white uppercase truncate">
                {selected.title}
              </div>
              <Link
                href={`/tales/${selected.slug}`}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-[#f5c518] text-[#03050a] font-mono font-bold text-[10px] tracking-[0.2em] uppercase"
              >
                <span>INSPECT 3D RIG</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. BATMAN CASE FILES VIEW (/tales & /work) — VISUAL MATRIX + 3D BATCOMPUTER
 * ==========================================================================*/
export function BatmanCaseFilesView() {
  const { playSonarPulse } = useTsushima();
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      {/* Compact 3D Batcomputer Header */}
      <section className="relative h-[340px] border-b border-[#f5c518]/25 overflow-hidden">
        <Canvas camera={{ position: [0, 2.4, 7.5], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[0, 4, 4]} intensity={3} color="#f5c518" />
          <BatcomputerCommandRig3D
            position={[0, -0.8, 0]}
            activeProjectTitle={`${filtered.length} CASE FILES`}
          />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
        <div className="absolute top-6 left-6 z-10 pointer-events-none">
          <span className="px-2.5 py-1 bg-black/80 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[10px] tracking-[0.25em] uppercase">
            BATCOMPUTER DATABASE
          </span>
          <h1 className="font-display text-2xl md:text-4xl tracking-[0.18em] text-white uppercase mt-2">
            CLASSIFIED <span className="text-[#f5c518]">CASE FILES</span>
          </h1>
        </div>

        <div className="absolute bottom-4 right-6 z-10 flex flex-wrap gap-2">
          {["all", "ai", "systems", "web", "backend"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                playSonarPulse();
              }}
              className={`px-3.5 py-1.5 text-[10px] font-mono tracking-[0.22em] uppercase border ${
                filter === cat
                  ? "border-[#f5c518] bg-[#f5c518] text-[#03050a] font-bold"
                  : "border-white/15 bg-black/80 text-[#8a99ad] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Visual Matrix */}
      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((p, i) => (
            <Link
              key={p.slug}
              href={`/tales/${p.slug}`}
              onClick={playSonarPulse}
              className="group border border-white/12 bg-[#060a14] hover:border-[#f5c518] transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={p.bannerImage}
                  alt={p.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-transparent to-black/50" />
                <div className="absolute top-3 left-3 right-3 flex justify-between">
                  <span className="px-2 py-0.5 bg-black/80 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[9px] uppercase">
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="px-2 py-0.5 bg-black/80 border border-[#5ce1ff]/40 text-[#5ce1ff] font-mono text-[9px] uppercase">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-base tracking-[0.16em] text-white uppercase group-hover:text-[#f5c518]">
                    {p.title}
                  </h3>
                  <div className="text-[10px] font-mono text-[#7a8b9e] mt-0.5">
                    {p.stack.slice(0, 3).join(" · ")}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#f5c518]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 3. BATMAN OMEGA PROTOCOLS (/mythic) — 5 FLAGSHIP SYSTEMS + 3D TUMBLER STAGE
 * ==========================================================================*/
export function BatmanMythicView() {
  const mythic = getMythicProjects();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = mythic[activeIdx] || mythic[0];

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="relative h-[520px] border-b border-[#f5c518]/30 overflow-hidden">
        <Canvas camera={{ position: [0, 3.2, 8.2], fov: 44 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[6, 12, 8]} intensity={1.8} color="#f5c518" />
          <pointLight position={[-4, 3, 4]} intensity={3} color="#ff2a4b" />
          <BatmobileTumbler3D position={[0, -0.5, 0]} />
          <BatSwarm3D count={60} />
          <OrbitControls enablePan={false} minDistance={5} maxDistance={14} />
        </Canvas>

        <div className="absolute top-6 left-6 z-10 pointer-events-none">
          <span className="px-3 py-1 bg-[#ff2a4b]/20 border border-[#ff2a4b] text-[#ff2a4b] font-mono text-[10px] tracking-[0.28em] uppercase">
            KNIGHTFALL OMEGA PROTOCOLS · 5 TIER-1 ASSETS
          </span>
          <h1 className="font-display text-3xl md:text-5xl tracking-[0.18em] text-white uppercase mt-2">
            OMEGA <span className="text-[#f5c518]">ARSENAL</span>
          </h1>
        </div>
      </section>

      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {mythic.map((p, idx) => (
            <Link
              key={p.slug}
              href={`/tales/${p.slug}`}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`group relative h-80 border overflow-hidden flex flex-col justify-end p-4 transition-all ${
                activeIdx === idx ? "border-[#f5c518]" : "border-white/15"
              }`}
            >
              <Image
                src={p.bannerImage}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-[#03050a]/40 to-transparent" />
              <div className="relative z-10">
                <span className="px-2 py-0.5 bg-[#f5c518] text-[#03050a] font-mono font-bold text-[9px] tracking-[0.2em] uppercase">
                  OMEGA 0{idx + 1}
                </span>
                <h3 className="font-display text-lg tracking-[0.16em] text-white uppercase mt-2">
                  {p.title}
                </h3>
                <div className="text-[10px] font-mono text-[#5ce1ff] mt-1">
                  {p.metrics[0]?.value}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 4. BATMAN ARMORY & GADGET VAULT (/gear) — INTERACTIVE 3D SHOWCASE
 * ==========================================================================*/
export function BatmanGearView() {
  const [selectedRig, setSelectedRig] = useState<"tumbler" | "batsuit" | "batarang" | "batsignal">("batsuit");
  const { detectiveVision, toggleDetectiveVision } = useTsushima();

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="relative h-[640px] border-b border-[#f5c518]/30 overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image
            src="/batman/batman-armory-vault.jpg"
            alt="WayneTech Armory"
            fill
            className="object-cover"
          />
        </div>

        <Canvas camera={{ position: [0, 2.5, 7.2], fov: 45 }}>
          <ambientLight intensity={0.65} />
          <directionalLight position={[6, 12, 8]} intensity={1.8} color="#f5c518" />
          <pointLight position={[-4, 3, 4]} intensity={3} color="#5ce1ff" />
          <gridHelper args={[24, 24, "#f5c518", "#0c1829"]} position={[0, -1.4, 0]} />

          {selectedRig === "batsuit" && (
            <BatsuitArmoryVault3D position={[0, -1.4, 0]} detectiveVision={detectiveVision} />
          )}
          {selectedRig === "tumbler" && (
            <BatmobileTumbler3D position={[0, -0.8, 0]} detectiveVision={detectiveVision} />
          )}
          {selectedRig === "batarang" && (
            <group position={[0, 0.6, 0]}>
              <Batarang3D position={[0, 0, 0]} scale={1.35} color="#f5c518" />
            </group>
          )}
          {selectedRig === "batsignal" && (
            <BatSignalSearchlight3D position={[0, -1.2, 2.5]} active={true} />
          )}

          <OrbitControls enablePan={false} minDistance={4} maxDistance={14} />
        </Canvas>

        {/* Top Header */}
        <div className="absolute top-6 left-6 z-20 pointer-events-none">
          <span className="px-3 py-1 bg-black/80 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[10px] tracking-[0.25em] uppercase">
            3D WAYNETECH ARMORY VAULT · DRAG TO INSPECT
          </span>
          <h1 className="font-display text-2xl md:text-4xl tracking-[0.18em] text-white uppercase mt-2">
            3D <span className="text-[#f5c518]">GADGET & SUIT VAULT</span>
          </h1>
        </div>

        <div className="absolute top-6 right-6 z-20">
          <button
            type="button"
            onClick={toggleDetectiveVision}
            className="px-3.5 py-2 border border-[#5ce1ff] bg-black/80 text-[#5ce1ff] font-mono text-[10px] tracking-[0.2em] uppercase"
          >
            BLUEPRINT X-RAY: {detectiveVision ? "ON" : "OFF"}
          </button>
        </div>

        {/* Bottom 3D Object Selector */}
        <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-wrap items-center justify-center gap-3">
          {[
            { id: "batsuit", label: "01 · MARK VIII BATSUIT VAULT", spec: "TRI-WEAVE TITANIUM" },
            { id: "tumbler", label: "02 · ARMORED TUMBLER", spec: "JET TURBINE STEALTH" },
            { id: "batarang", label: "03 · SONIC BATARANG", spec: "CARBON FIBER ALLOY" },
            { id: "batsignal", label: "04 · GCPD BAT-SIGNAL", spec: "CARBON ARC SEARCHLIGHT" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRig(item.id as typeof selectedRig)}
              className={`px-5 py-3 border text-left transition-all ${
                selectedRig === item.id
                  ? "border-[#f5c518] bg-[#f5c518] text-[#03050a] font-bold"
                  : "border-white/15 bg-black/85 text-white hover:border-[#f5c518]/50"
              }`}
            >
              <div className="font-mono text-xs tracking-[0.2em] uppercase">{item.label}</div>
              <div className="text-[9px] font-mono tracking-[0.18em] opacity-75 uppercase">
                {item.spec}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 5. BATMAN COMBAT & DETECTIVE MODES (/techniques) — VISUAL HUD SKILL MATRIX
 * ==========================================================================*/
export function BatmanTechniquesView() {
  const [activeMode, setActiveMode] = useState(0);

  const modes = [
    {
      code: "MODE 01",
      name: "DETECTIVE SONAR VISION",
      domain: "AI & ML PIPELINES",
      color: "#5ce1ff",
      stats: [
        { k: "PyTorch / OpenCV", v: 96 },
        { k: "LLM / RAG Agents", v: 94 },
        { k: "Whisper / Audio DSP", v: 92 },
      ],
    },
    {
      code: "MODE 02",
      name: "ARMORED TUMBLER CORE",
      domain: "SYSTEMS & C / PYTHON",
      color: "#f5c518",
      stats: [
        { k: "POSIX C / Socket Epoll", v: 95 },
        { k: "Memory / RESP Parsers", v: 93 },
        { k: "Async Workers / Queues", v: 96 },
      ],
    },
    {
      code: "MODE 03",
      name: "BATCOMPUTER HOLOGRAM",
      domain: "3D WEB & REALTIME UI",
      color: "#ff2a4b",
      stats: [
        { k: "Next.js 16 / React 19", v: 98 },
        { k: "Three.js / WebGL Shaders", v: 94 },
        { k: "WebSockets / Socket.io", v: 95 },
      ],
    },
    {
      code: "MODE 04",
      name: "STEALTH PREDATOR NET",
      domain: "DISTRIBUTED CLOUD & AUTH",
      color: "#c8a2ff",
      stats: [
        { k: "Docker / Redis / Postgres", v: 95 },
        { k: "JWT / RBAC / OAuth2", v: 96 },
        { k: "FastAPI / Node.js", v: 97 },
      ],
    },
  ];

  const current = modes[activeMode];

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Batarang & Bat-Suit Telemetry Canvas */}
          <div className="lg:col-span-6 h-[500px] border border-[#f5c518]/30 bg-[#050812] relative">
            <Canvas camera={{ position: [0, 1.5, 6.2], fov: 45 }}>
              <ambientLight intensity={0.7} />
              <pointLight position={[4, 5, 4]} intensity={3} color={current.color} />
              <Batarang3D position={[0, 0.5, 0]} scale={1.25} color={current.color} />
              <BatSwarm3D count={45} />
              <OrbitControls enablePan={false} />
            </Canvas>
            <div className="absolute top-4 left-4">
              <span
                className="px-3 py-1 border font-mono text-[10px] tracking-[0.25em] uppercase bg-black/80"
                style={{ borderColor: current.color, color: current.color }}
              >
                {current.code} · {current.domain}
              </span>
            </div>
          </div>

          {/* Right Mode Selector + Visual Bars */}
          <div className="lg:col-span-6 flex flex-col justify-between border border-white/15 bg-[#060a14] p-6">
            <div className="grid grid-cols-2 gap-3">
              {modes.map((m, i) => (
                <button
                  key={m.code}
                  type="button"
                  onClick={() => setActiveMode(i)}
                  className={`p-4 border text-left transition-all ${
                    activeMode === i
                      ? "border-[#f5c518] bg-[#f5c518]/15"
                      : "border-white/10 bg-black/40 hover:border-white/30"
                  }`}
                >
                  <div className="text-[9px] font-mono tracking-[0.22em] text-[#5ce1ff]">
                    {m.code}
                  </div>
                  <div className="font-display text-sm tracking-[0.16em] text-white uppercase mt-1">
                    {m.name}
                  </div>
                </button>
              ))}
            </div>

            <div className="my-6 space-y-5">
              {current.stats.map((st) => (
                <div key={st.k}>
                  <div className="flex justify-between text-xs font-mono tracking-[0.18em] uppercase mb-2">
                    <span className="text-white">{st.k}</span>
                    <span style={{ color: current.color }}>{st.v}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{ width: `${st.v}%`, backgroundColor: current.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[10px] font-mono tracking-[0.22em] text-[#7a8b9e] uppercase">
              WAYNETECH COMBAT TELEMETRY · CALIBRATED ACROSS 16 PRODUCTION REPOSITORIES
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 6. BATMAN TELEMETRY (/shrines) & WAYNE FILE (/chronicles) & BAT-SIGNAL (/council)
 * ==========================================================================*/
export function BatmanShrinesView() {
  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 h-[460px] border border-[#5ce1ff]/35 bg-[#040812] relative">
            <Canvas camera={{ position: [0, 2.2, 7.5], fov: 45 }}>
              <ambientLight intensity={0.6} />
              <pointLight position={[0, 5, 5]} intensity={3} color="#5ce1ff" />
              <BatcomputerCommandRig3D
                position={[0, -0.9, 0]}
                activeProjectTitle="TELEMETRY ONLINE"
              />
              <OrbitControls enablePan={false} />
            </Canvas>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: "ENGINEERED SYSTEMS", val: "16", sub: "FULL-STACK & AI" },
              { label: "CORE LANGUAGES", val: "C · PY · TS", sub: "LOW & HIGH LEVEL" },
              { label: "GITHUB HANDLE", val: "@udit2005", sub: "ACTIVE COMMITS" },
              { label: "LEETCODE / DSA", val: "udit_awasthi", sub: "ALGORITHMIC CORE" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="border border-white/15 bg-[#060a14] p-5 flex flex-col justify-between"
              >
                <span className="text-[9px] font-mono tracking-[0.22em] text-[#5ce1ff] uppercase">
                  {stat.label}
                </span>
                <div className="font-display text-2xl tracking-[0.14em] text-[#f5c518] my-2">
                  {stat.val}
                </div>
                <span className="text-[10px] font-mono text-[#7a8b9e] uppercase">
                  {stat.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function BatmanChroniclesView() {
  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 h-[500px] border border-[#f5c518]/35 bg-[#040812] relative">
            <Canvas camera={{ position: [0, 2.2, 6.2], fov: 45 }}>
              <ambientLight intensity={0.65} />
              <pointLight position={[4, 5, 4]} intensity={3} color="#f5c518" />
              <BatsuitArmoryVault3D position={[0, -1.4, 0]} />
              <OrbitControls enablePan={false} />
            </Canvas>
          </div>

          <div className="lg:col-span-6 border border-white/15 bg-[#060a14] p-8 flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 border border-[#f5c518] text-[#f5c518] font-mono text-[10px] tracking-[0.25em] uppercase">
                WAYNE ENTERPRISES · EXECUTIVE DOSSIER
              </span>
              <h1 className="font-display text-3xl md:text-5xl tracking-[0.18em] text-white uppercase mt-4">
                {siteConfig.name}
              </h1>
              <p className="text-sm font-mono text-[#5ce1ff] tracking-[0.2em] uppercase mt-1">
                FULL-STACK, AI & SYSTEMS ARCHITECT · INDIA
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 border border-white/10 bg-black/50">
                  <div className="text-[9px] font-mono text-[#7a8b9e] uppercase">
                    PRIMARY SPECIALIZATION
                  </div>
                  <div className="font-display text-base text-white uppercase mt-1">
                    AI SYSTEMS & FULL-STACK
                  </div>
                </div>
                <div className="p-4 border border-white/10 bg-black/50">
                  <div className="text-[9px] font-mono text-[#7a8b9e] uppercase">
                    STATUS
                  </div>
                  <div className="font-display text-base text-[#f5c518] uppercase mt-1">
                    ACTIVE ON GOTHAM GRID
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-6 border-t border-white/10">
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 bg-[#f5c518] text-[#03050a] font-mono font-bold text-xs tracking-[0.2em] uppercase flex items-center gap-2"
              >
                <Code2 className="w-4 h-4" />
                <span>GITHUB</span>
              </a>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 border border-[#5ce1ff] text-[#5ce1ff] font-mono font-bold text-xs tracking-[0.2em] uppercase flex items-center gap-2"
              >
                <Globe className="w-4 h-4" />
                <span>LINKEDIN</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function BatmanCouncilView() {
  const { batSignalActive, toggleBatSignal, playSonarPulse } = useTsushima();

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      <section className="tsushima-container pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive 3D Rooftop Bat-Signal Switch */}
          <div className="lg:col-span-7 h-[520px] border border-[#f5c518]/40 bg-[#040812] relative overflow-hidden">
            <Canvas camera={{ position: [0, 4.5, 11.5], fov: 45 }}>
              <ambientLight intensity={0.55} />
              <pointLight position={[0, 6, 4]} intensity={3} color="#f5c518" />
              <Stars radius={50} depth={25} count={1000} factor={3} fade />
              <BatSignalSearchlight3D
                position={[0, -1.5, 2]}
                active={batSignalActive}
                onToggle={() => {
                  toggleBatSignal();
                  playSonarPulse();
                }}
              />
              <BatSwarm3D count={50} />
              <OrbitControls enablePan={false} />
            </Canvas>

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.22em] text-[#8a99ad] uppercase bg-black/80 px-3 py-1.5 border border-white/10">
                CLICK THE 3D SEARCHLIGHT TO TOGGLE SKY PROJECTION
              </span>
              <button
                type="button"
                onClick={() => {
                  toggleBatSignal();
                  playSonarPulse();
                }}
                className="px-4 py-2 bg-[#f5c518] text-[#03050a] font-mono font-bold text-xs tracking-[0.22em] uppercase"
              >
                {batSignalActive ? "SHUT DOWN SIGNAL" : "IGNITE BAT-SIGNAL"}
              </button>
            </div>
          </div>

          {/* Direct Uplink Channels */}
          <div className="lg:col-span-5 border border-white/15 bg-[#060a14] p-8 flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 border border-[#5ce1ff] text-[#5ce1ff] font-mono text-[10px] tracking-[0.25em] uppercase">
                GCPD ROOFTOP UPLINK
              </span>
              <h1 className="font-display text-3xl tracking-[0.18em] text-white uppercase mt-4">
                SUMMON <span className="text-[#f5c518]">THE KNIGHT</span>
              </h1>
            </div>

            <div className="space-y-3 my-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between p-4 border border-[#f5c518]/50 bg-[#f5c518]/10 hover:bg-[#f5c518]/20 transition-all"
              >
                <span className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[#f5c518] uppercase">
                  <Mail className="w-4 h-4" />
                  <span>{siteConfig.email}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#f5c518]" />
              </a>

              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 border border-white/15 bg-black/50 hover:border-[#5ce1ff] transition-all"
              >
                <span className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-white uppercase">
                  <Code2 className="w-4 h-4 text-[#5ce1ff]" />
                  <span>GITHUB · @{siteConfig.github.username}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#5ce1ff]" />
              </a>

              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 border border-white/15 bg-black/50 hover:border-[#5ce1ff] transition-all"
              >
                <span className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-white uppercase">
                  <Globe className="w-4 h-4 text-[#5ce1ff]" />
                  <span>LINKEDIN · UDIT AWASTHI</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#5ce1ff]" />
              </a>
            </div>

            <div className="text-[10px] font-mono tracking-[0.22em] text-[#7a8b9e] uppercase">
              ENCRYPTED WAYNETECH SATELLITE LINK · RESPONSE TIME &lt; 24H
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
