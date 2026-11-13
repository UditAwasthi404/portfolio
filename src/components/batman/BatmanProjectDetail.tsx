"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import Image from "next/image";
import { type EnrichedProject, getAdjacentProjects } from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import {
  BatmobileTumbler3D,
  BatsuitArmoryVault3D,
  BatcomputerCommandRig3D,
  Batarang3D,
  BatSwarm3D,
  useBatSymbolGeometry,
} from "./BatmanModels3D";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code2,
  Eye,
  Cpu,
  Layers,
  Shield,
  Flame,
} from "lucide-react";

function HologramArchitectureCore3D({
  project,
  detectiveVision,
}: {
  project: EnrichedProject;
  detectiveVision: boolean;
}) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const batGeo = useBatSymbolGeometry(0.14, 0.7);

  useFrame((_, delta) => {
    elapsedRef.current += Math.min(delta, 0.1);
    const t = elapsedRef.current;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.55;
      ring1Ref.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.7;
    }
  });

  return (
    <group>
      {/* Category-Specific 3D Batman Object in the Center */}
      {project.category === "systems" && (
        <BatmobileTumbler3D position={[0, -0.8, 0]} detectiveVision={detectiveVision} />
      )}
      {project.category === "ai" && (
        <BatsuitArmoryVault3D position={[0, -1.6, 0]} detectiveVision={detectiveVision} />
      )}
      {project.category === "web" && (
        <BatcomputerCommandRig3D
          position={[0, -1.5, -1]}
          activeProjectTitle={project.title}
        />
      )}
      {project.category === "backend" && (
        <group position={[0, 0.4, 0]}>
          <Batarang3D position={[0, 0, 0]} scale={1.1} color="#f5c518" />
          <mesh geometry={batGeo} position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#5ce1ff" wireframe />
          </mesh>
        </group>
      )}

      {/* Orbiting Holographic Telemetry Rings */}
      <mesh ref={ring1Ref} position={[0, 0.5, 0]}>
        <torusGeometry args={[3.9, 0.02, 16, 80]} />
        <meshBasicMaterial color="#5ce1ff" />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.5, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[4.4, 0.02, 16, 80]} />
        <meshBasicMaterial color="#f5c518" />
      </mesh>

      {/* Floating 3D Stack Nodes */}
      {project.stack.slice(0, 6).map((_, i) => {
        const angle = (i / Math.min(project.stack.length, 6)) * Math.PI * 2;
        const r = 3.6;
        return (
          <Float key={i} speed={2} floatIntensity={0.5}>
            <mesh
              position={[
                Math.cos(angle) * r,
                0.6 + (i % 2 === 0 ? 0.5 : -0.4),
                Math.sin(angle) * r,
              ]}
            >
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color="#f5c518"
                emissive="#f5c518"
                emissiveIntensity={0.8}
                wireframe={detectiveVision}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

export default function BatmanProjectDetail({
  project,
}: {
  project: EnrichedProject;
}) {
  const { detectiveVision, toggleDetectiveVision, setRealm, playSonarPulse } =
    useTsushima();
  const { prev, next } = getAdjacentProjects(project.slug);
  const [explodedView, setExplodedView] = useState(false);

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5] pb-24">
      {/* TOP BAR */}
      <div className="border-b border-white/10 bg-[#050811]">
        <div className="tsushima-container py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/tales"
            onClick={playSonarPulse}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.22em] uppercase text-[#8a99ad] hover:text-[#f5c518]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ALL 16 CASE FILES</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDetectiveVision}
              className={`px-3 py-1.5 border text-[10px] font-mono tracking-[0.2em] uppercase flex items-center gap-1.5 ${
                detectiveVision
                  ? "border-[#5ce1ff] bg-[#5ce1ff] text-[#03050a] font-bold"
                  : "border-[#5ce1ff]/40 text-[#5ce1ff]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>DETECTIVE X-RAY</span>
            </button>
            <button
              type="button"
              onClick={() => setRealm("tsushima")}
              className="px-3 py-1.5 border border-[#c82829]/60 bg-[#c82829]/15 text-white text-[10px] font-mono tracking-[0.2em] uppercase flex items-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5 text-[#c82829]" />
              <span>VIEW IN TSUSHIMA</span>
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 1: SPLIT 3D HOLOGRAPHIC INSPECTOR + VISUAL HUD METRICS */}
      <section className="tsushima-container pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 7 COLS: INTERACTIVE 3D HOLOGRAM STAGE */}
          <div className="lg:col-span-7 relative h-[520px] border border-[#f5c518]/35 bg-[#040812] overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <Image
                src={project.bannerImage}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            <Canvas camera={{ position: [0, 2.8, 8.8], fov: 45 }}>
              <ambientLight intensity={0.65} />
              <directionalLight position={[6, 12, 8]} intensity={1.6} color="#f5c518" />
              <pointLight position={[-5, 3, 4]} intensity={2.8} color="#5ce1ff" />
              <Stars radius={40} depth={20} count={800} factor={2} fade />
              <gridHelper args={[24, 24, "#f5c518", "#0c1829"]} position={[0, -1.65, 0]} />

              <group scale={explodedView ? 1.18 : 1}>
                <HologramArchitectureCore3D
                  project={project}
                  detectiveVision={detectiveVision}
                />
              </group>

              <OrbitControls enablePan={false} minDistance={4.5} maxDistance={14} />
            </Canvas>

            {/* Stage Overlay Controls */}
            <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
              <span className="px-2.5 py-1 bg-black/80 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[10px] tracking-[0.22em] uppercase">
                3D HOLOGRAM · {project.category.toUpperCase()} CLASS
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-[0.2em] text-[#8a99ad] uppercase bg-black/75 px-2.5 py-1 border border-white/10">
                DRAG TO ROTATE 3D RIG · SCROLL TO ZOOM
              </span>
              <button
                type="button"
                onClick={() => setExplodedView(!explodedView)}
                className="px-3 py-1.5 bg-[#f5c518] text-[#03050a] font-mono font-bold text-[10px] tracking-[0.2em] uppercase"
              >
                {explodedView ? "COMPACT RIG" : "EXPAND 3D SCALE"}
              </button>
            </div>
          </div>

          {/* RIGHT 5 COLS: COMPACT VISUAL TELEMETRY PANEL (MINIMAL TEXT) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-white/15 bg-[#060a14] p-6">
            <div className="space-y-5">
              {/* Visual Artwork Header */}
              <div className="relative h-40 w-full border border-white/15 overflow-hidden">
                <Image
                  src={project.bannerImage}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-mono tracking-[0.25em] text-[#5ce1ff] uppercase">
                      {project.year} · {project.region.toUpperCase()} SECTOR
                    </span>
                    <h1 className="font-display text-2xl md:text-3xl tracking-[0.16em] text-white uppercase">
                      {project.title}
                    </h1>
                  </div>
                </div>
              </div>

              {/* Short 1-Line Tagline */}
              <p className="text-sm text-[#b8c4d4] font-mono leading-relaxed border-l-2 border-[#f5c518] pl-3">
                {project.tagline}
              </p>

              {/* 4 Visual Telemetry Gauges */}
              <div className="grid grid-cols-2 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 border border-white/10 bg-black/50 flex flex-col justify-between"
                  >
                    <span className="text-[9px] font-mono tracking-[0.22em] text-[#7a8b9e] uppercase">
                      {m.label}
                    </span>
                    <span className="font-display text-lg tracking-[0.14em] text-[#f5c518] mt-1">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech Stack Visual Chips */}
              <div>
                <div className="text-[9px] font-mono tracking-[0.25em] text-[#5ce1ff] uppercase mb-2">
                  EQUIPPED WAYNETECH MODULES ({project.stack.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 border border-[#5ce1ff]/35 bg-[#5ce1ff]/10 text-[#ece5d5] font-mono text-[10px] tracking-[0.16em] uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-4 border border-[#f5c518] bg-[#f5c518] text-[#03050a] font-mono font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                >
                  <Code2 className="w-4 h-4" />
                  <span>SOURCE CODE</span>
                </a>
              )}
              <Link
                href="/map"
                className="flex-1 py-3 px-4 border border-[#5ce1ff] bg-[#5ce1ff]/15 text-[#5ce1ff] font-mono font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#5ce1ff]/25 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>GOTHAM GRID</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VISUAL SYSTEM PIPELINE NODES (3 CARDS, CONCISE VISUAL LAYOUT) */}
      <section className="tsushima-container mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {project.systemLayers.map((layer, i) => (
            <div
              key={layer.layer}
              className="p-5 border border-white/12 bg-[#060a14] relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2 py-0.5 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[9px] tracking-[0.22em] uppercase">
                  NODE 0{i + 1}
                </span>
                <Layers className="w-4 h-4 text-[#5ce1ff]" />
              </div>
              <h3 className="font-display text-base tracking-[0.16em] text-white uppercase">
                {layer.layer}
              </h3>
              <p className="mt-2 text-xs font-mono text-[#5ce1ff]">
                {layer.role}
              </p>
              <p className="mt-1.5 text-xs text-[#9aa8bc] line-clamp-2">
                {layer.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: NEXT / PREV CASE FILE SWITCHER */}
      <section className="tsushima-container mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href={`/tales/${prev.slug}`}
            onClick={playSonarPulse}
            className="group relative h-32 border border-white/15 overflow-hidden flex items-center justify-between p-6 bg-[#050811] hover:border-[#f5c518]"
          >
            <Image
              src={prev.bannerImage}
              alt={prev.title}
              fill
              className="object-cover opacity-25 group-hover:scale-105 transition-transform"
            />
            <div className="relative z-10 flex items-center gap-3">
              <ArrowLeft className="w-5 h-5 text-[#f5c518]" />
              <div>
                <div className="text-[9px] font-mono tracking-[0.24em] text-[#8a99ad] uppercase">
                  PREVIOUS CASE FILE
                </div>
                <div className="font-display text-lg tracking-[0.16em] text-white uppercase">
                  {prev.title}
                </div>
              </div>
            </div>
          </Link>

          <Link
            href={`/tales/${next.slug}`}
            onClick={playSonarPulse}
            className="group relative h-32 border border-white/15 overflow-hidden flex items-center justify-end p-6 bg-[#050811] hover:border-[#f5c518] text-right"
          >
            <Image
              src={next.bannerImage}
              alt={next.title}
              fill
              className="object-cover opacity-25 group-hover:scale-105 transition-transform"
            />
            <div className="relative z-10 flex items-center gap-3">
              <div>
                <div className="text-[9px] font-mono tracking-[0.24em] text-[#8a99ad] uppercase">
                  NEXT CASE FILE
                </div>
                <div className="font-display text-lg tracking-[0.16em] text-white uppercase">
                  {next.title}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#f5c518]" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
