"use client";

import React, { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import Image from "next/image";
import { allProjects, getFeaturedProjects } from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import {
  BatmobileTumbler3D,
  BatSignalSearchlight3D,
  BatsuitArmoryVault3D,
  BatcomputerCommandRig3D,
  Batarang3D,
  BatSwarm3D,
} from "./BatmanModels3D";
import {
  Shield,
  Radar,
  Car,
  Cpu,
  Sparkles,
  ArrowUpRight,
  Eye,
  Compass,
  Flame,
  Crosshair,
} from "lucide-react";

type CameraStation = "overview" | "batmobile" | "batcomputer" | "batsuit" | "batsignal";

const STATION_CAMERAS: Record<
  CameraStation,
  { pos: [number, number, number]; target: [number, number, number]; label: string; sub: string }
> = {
  overview: {
    pos: [0, 6.2, 16.5],
    target: [0, 1.8, 0],
    label: "00 · FULL BATCAVE",
    sub: "ORBITAL OVERVIEW",
  },
  batmobile: {
    pos: [-6.5, 2.6, 6.2],
    target: [-6.5, 0.9, -1.5],
    label: "01 · TUMBLER BAY",
    sub: "ARMORED BATMOBILE",
  },
  batcomputer: {
    pos: [0, 2.9, 6.8],
    target: [0, 2.2, -3.5],
    label: "02 · BATCOMPUTER",
    sub: "6-SCREEN COMMAND RIG",
  },
  batsuit: {
    pos: [6.5, 2.7, 5.8],
    target: [6.5, 1.9, -1.5],
    label: "03 · ARMORY VAULT",
    sub: "MARK VIII BATSUIT",
  },
  batsignal: {
    pos: [0, 7.5, 11.5],
    target: [0, 7.2, -6.5],
    label: "04 · BAT-SIGNAL",
    sub: "GOTHAM SKY PROJECTION",
  },
};

function CameraRigController({ station }: { station: CameraStation }) {
  const targetVec = useRef(new THREE.Vector3(...STATION_CAMERAS.overview.target));
  const posVec = useRef(new THREE.Vector3(...STATION_CAMERAS.overview.pos));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    const desiredPos = STATION_CAMERAS[station].pos;
    const desiredTarget = STATION_CAMERAS[station].target;

    posVec.current.set(...desiredPos);
    targetVec.current.set(...desiredTarget);

    if (station !== "overview") {
      state.camera.position.lerp(posVec.current, dt * 3.2);
      state.camera.lookAt(targetVec.current);
    }
  });

  return null;
}

export default function BatmanHomeView() {
  const {
    detectiveVision,
    toggleDetectiveVision,
    batSignalActive,
    toggleBatSignal,
    setRealm,
    playSonarPulse,
  } = useTsushima();

  const [station, setStation] = useState<CameraStation>("overview");
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const featured = getFeaturedProjects();
  const activeProject = allProjects[selectedProjectIndex] || featured[0];

  const filteredProjects =
    activeCategory === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#03050a] text-[#ece5d5]">
      {/* SECTION 1: FULL-BLEED INTERACTIVE 3D BATCAVE COMMAND STAGE */}
      <section className="relative w-full h-[88vh] min-h-[680px] border-b border-[#f5c518]/25 overflow-hidden">
        {/* Subtle Gotham Backdrop Layer */}
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <Image
            src="/batman/batman-batcave-hub.jpg"
            alt="Batcave Hub"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-[#03050a]/45 to-[#03050a]/80" />
        </div>

        {/* 3D WebGL Batcave Canvas */}
        <div className="absolute inset-0 z-10">
          <Canvas
            shadows
            camera={{ position: [0, 6.2, 16.5], fov: 46 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
          >
            <fog attach="fog" args={["#03050a", 12, 38]} />
            <ambientLight intensity={0.55} />
            <directionalLight
              position={[8, 16, 10]}
              intensity={1.6}
              color={detectiveVision ? "#5ce1ff" : "#f5c518"}
            />
            <pointLight position={[-7, 4, 2]} intensity={3.2} color="#5ce1ff" distance={16} />
            <pointLight position={[7, 4, 2]} intensity={3.2} color="#f5c518" distance={16} />

            <Stars radius={60} depth={30} count={1400} factor={3} saturation={0} fade speed={0.8} />

            {/* Obsidian Batcave Platform Floor + Tactical Hex Grid */}
            <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[60, 60]} />
              <meshStandardMaterial color="#04070e" metalness={0.9} roughness={0.25} />
            </mesh>
            <gridHelper
              args={[44, 44, detectiveVision ? "#5ce1ff" : "#f5c518", "#0c1829"]}
              position={[0, -0.22, 0]}
            />

            {/* STATION 1 (LEFT): 3D ARMORED TUMBLER BATMOBILE ON TURNTABLE */}
            <BatmobileTumbler3D
              position={[-6.5, 0, -1.5]}
              detectiveVision={detectiveVision}
              onSelect={() => {
                setStation("batmobile");
                playSonarPulse();
              }}
            />

            {/* STATION 2 (CENTER): 3D CURVED MULTI-MONITOR BATCOMPUTER RIG */}
            <BatcomputerCommandRig3D
              position={[0, 0, -3.5]}
              activeProjectTitle={activeProject.title}
              onSelect={() => {
                setStation("batcomputer");
                playSonarPulse();
              }}
            />

            {/* STATION 3 (RIGHT): 3D MARK VIII BATSUIT ARMORY VAULT */}
            <BatsuitArmoryVault3D
              position={[6.5, 0, -1.5]}
              detectiveVision={detectiveVision}
              onSelect={() => {
                setStation("batsuit");
                playSonarPulse();
              }}
            />

            {/* STATION 4 (REAR UPPER): 3D BAT-SIGNAL SEARCHLIGHT & SKY PROJECTION */}
            <BatSignalSearchlight3D
              position={[0, 0, -6.5]}
              active={batSignalActive}
              onToggle={() => {
                toggleBatSignal();
                playSonarPulse();
              }}
            />

            {/* FLANKING 3D SPINNING RAZOR BATARANGS */}
            <Batarang3D position={[-3.4, 3.2, 1.5]} scale={0.42} color="#f5c518" />
            <Batarang3D position={[3.4, 3.2, 1.5]} scale={0.42} color="#5ce1ff" />

            {/* 90 FLYING 3D BATS CIRCLING THE CAVERN */}
            <BatSwarm3D count={90} />

            <CameraRigController station={station} />
            <OrbitControls
              enablePan={false}
              enableZoom={true}
              minDistance={5}
              maxDistance={24}
              maxPolarAngle={Math.PI / 2 - 0.04}
            />
          </Canvas>
        </div>

        {/* TOP-LEFT COMPACT VISUAL HUD BADGE */}
        <div className="absolute top-6 left-6 z-20 pointer-events-none hidden sm:flex flex-col gap-2">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#040812]/85 border border-[#f5c518]/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#f5c518] animate-ping" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#f5c518] uppercase">
              BATCAVE 3D ENGINE · DRAG TO ORBIT · CLICK 3D OBJECTS
            </span>
          </div>
          <h1 className="font-display text-2xl md:text-4xl tracking-[0.18em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            THE DARK KNIGHT <span className="text-[#f5c518]">ARCHIVE</span>
          </h1>
        </div>

        {/* TOP-RIGHT QUICK ACTION HUD PILLS */}
        <div className="absolute top-6 right-6 z-20 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              toggleBatSignal();
              playSonarPulse();
            }}
            className={`px-3.5 py-2 border text-[10px] font-mono tracking-[0.22em] uppercase backdrop-blur-md transition-all flex items-center gap-2 ${
              batSignalActive
                ? "border-[#f5c518] bg-[#f5c518]/20 text-[#f5c518]"
                : "border-white/20 bg-black/70 text-[#8a99ad]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D BAT-SIGNAL: {batSignalActive ? "ON" : "OFF"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleDetectiveVision();
              playSonarPulse();
            }}
            className={`px-3.5 py-2 border text-[10px] font-mono tracking-[0.22em] uppercase backdrop-blur-md transition-all flex items-center gap-2 ${
              detectiveVision
                ? "border-[#5ce1ff] bg-[#5ce1ff] text-[#03050a] font-bold"
                : "border-[#5ce1ff]/40 bg-black/70 text-[#5ce1ff]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>DETECTIVE X-RAY</span>
          </button>

          <button
            type="button"
            onClick={() => setRealm("tsushima")}
            className="px-3.5 py-2 border border-[#c82829]/70 bg-[#c82829]/20 text-white hover:bg-[#c82829]/40 text-[10px] font-mono tracking-[0.2em] uppercase backdrop-blur-md flex items-center gap-1.5 transition-all"
          >
            <Flame className="w-3.5 h-3.5 text-[#c82829]" />
            <span>THEME I: TSUSHIMA</span>
          </button>
        </div>

        {/* BOTTOM CAMERA STATION DOCK + ACTIVE TARGET HUD BAR */}
        <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col xl:flex-row items-stretch xl:items-end justify-between gap-4 pointer-events-none">
          {/* 5 Camera Station Buttons */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 bg-[#04070f]/90 border border-white/15 p-2 backdrop-blur-xl">
            {(Object.keys(STATION_CAMERAS) as CameraStation[]).map((key) => {
              const st = STATION_CAMERAS[key];
              const active = station === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setStation(key);
                    playSonarPulse();
                  }}
                  className={`px-3.5 py-2 text-left border transition-all ${
                    active
                      ? "border-[#f5c518] bg-[#f5c518]/15 text-[#f5c518]"
                      : "border-white/10 bg-black/50 text-[#9aa8bc] hover:border-white/30 hover:text-white"
                  }`}
                >
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold">
                    {st.label}
                  </div>
                  <div className="text-[9px] tracking-[0.18em] opacity-70 uppercase">
                    {st.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact Visual Target Card for Active Project on Batcomputer */}
          <div className="pointer-events-auto flex items-center gap-4 bg-[#040812]/92 border border-[#5ce1ff]/40 p-3 backdrop-blur-xl max-w-xl">
            <div className="relative w-24 h-16 shrink-0 border border-white/15 overflow-hidden">
              <Image
                src={activeProject.bannerImage}
                alt={activeProject.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono tracking-[0.24em] text-[#5ce1ff] uppercase">
                  CASE #{String(selectedProjectIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 border border-[#f5c518]/40 text-[#f5c518] uppercase">
                  {activeProject.category}
                </span>
              </div>
              <div className="font-display text-base tracking-[0.16em] text-white uppercase truncate mt-0.5">
                {activeProject.title}
              </div>
              <div className="flex items-center gap-2 mt-1">
                {activeProject.stack.slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="text-[9px] font-mono text-[#9aa8bc] border border-white/10 px-1.5 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedProjectIndex((prev) => (prev + 1) % allProjects.length);
                  setStation("batcomputer");
                  playSonarPulse();
                }}
                className="px-2.5 py-1 border border-white/20 text-[9px] font-mono tracking-[0.2em] uppercase hover:border-[#5ce1ff] text-[#5ce1ff]"
              >
                NEXT ▸
              </button>
              <Link
                href={`/tales/${activeProject.slug}`}
                className="px-2.5 py-1 bg-[#f5c518] text-[#03050a] font-bold text-[9px] font-mono tracking-[0.2em] uppercase flex items-center gap-1"
              >
                <span>OPEN</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4 VISUAL WAYNETECH BENTO HUB CARDS (HIGH VISUAL, MINIMAL TEXT) */}
      <section className="tsushima-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              href: "/map",
              title: "3D GOTHAM SONAR GRID",
              sub: "16 INTERACTIVE TOWERS",
              img: "/batman/batman-gotham-map.jpg",
              accent: "#5ce1ff",
              icon: Compass,
            },
            {
              href: "/gear",
              title: "3D WAYNETECH ARMORY",
              sub: "TUMBLER · SUIT · BATARANG",
              img: "/batman/batman-armory-vault.jpg",
              accent: "#f5c518",
              icon: Shield,
            },
            {
              href: "/techniques",
              title: "COMBAT & DETECTIVE HUD",
              sub: "4 TACTICAL MODES",
              img: "/batman/batman-hero-gotham.jpg",
              accent: "#ff2a4b",
              icon: Radar,
            },
            {
              href: "/shrines",
              title: "BATCOMPUTER TELEMETRY",
              sub: "LIVE GITHUB · LEETCODE",
              img: "/batman/batman-batcave-hub.jpg",
              accent: "#5ce1ff",
              icon: Cpu,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                onClick={playSonarPulse}
                className="group relative h-64 border border-white/15 overflow-hidden bg-[#060a12] hover:border-[#f5c518] transition-all"
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-[#03050a]/35 to-transparent" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span
                    className="px-2 py-0.5 text-[9px] font-mono tracking-[0.22em] uppercase border bg-black/75"
                    style={{ color: card.accent, borderColor: card.accent }}
                  >
                    {card.sub}
                  </span>
                  <Icon className="w-4 h-4 text-[#f5c518]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <h3 className="font-display text-base tracking-[0.18em] text-white uppercase">
                    {card.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#f5c518] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: VISUAL CASE FILES MATRIX (ALL 16 PROJECTS — IMAGE + HUD METERS, NO WALLS OF TEXT) */}
      <section className="tsushima-container pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="text-[10px] font-mono tracking-[0.3em] text-[#5ce1ff] uppercase">
              WAYNETECH CLASSIFIED ARCHIVE · 16 VISUAL DOSSIERS
            </div>
            <h2 className="font-display text-2xl md:text-4xl tracking-[0.18em] text-white uppercase mt-1">
              ACTIVE <span className="text-[#f5c518]">CASE FILES</span>
            </h2>
          </div>

          {/* Visual Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {["all", "ai", "systems", "web", "backend"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  playSonarPulse();
                }}
                className={`px-3.5 py-1.5 text-[10px] font-mono tracking-[0.22em] uppercase border transition-all ${
                  activeCategory === cat
                    ? "border-[#f5c518] bg-[#f5c518] text-[#03050a] font-bold"
                    : "border-white/15 bg-white/[0.02] text-[#8a99ad] hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {filteredProjects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/tales/${project.slug}`}
              onClick={playSonarPulse}
              className="group relative border border-white/12 bg-[#060a14] hover:border-[#f5c518] transition-all overflow-hidden flex flex-col"
            >
              {/* Visual Cover + Telemetry Overlay */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.bannerImage}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a14] via-transparent to-black/60" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-black/80 border border-[#f5c518]/50 text-[#f5c518] font-mono text-[9px] tracking-[0.22em] uppercase">
                    FILE #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="px-2 py-0.5 bg-black/80 border border-[#5ce1ff]/40 text-[#5ce1ff] font-mono text-[9px] tracking-[0.2em] uppercase">
                    {project.category}
                  </span>
                </div>

                {/* Target Reticle on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/35">
                  <div className="w-12 h-12 rounded-full border border-[#f5c518] flex items-center justify-center bg-black/70">
                    <Crosshair className="w-5 h-5 text-[#f5c518]" />
                  </div>
                </div>
              </div>

              {/* Minimal HUD Footer */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base tracking-[0.16em] text-white uppercase group-hover:text-[#f5c518] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[10px] font-mono text-[#7a8b9e]">
                      {project.year}
                    </span>
                  </div>
                  {/* Threat / Complexity Telemetry Bar */}
                  <div className="mt-2.5 flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <span
                        key={bar}
                        className="h-1 flex-1"
                        style={{
                          background:
                            bar <= (project.taleType === "mythic" ? 5 : 4)
                              ? "#f5c518"
                              : "rgba(255,255,255,0.12)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono tracking-[0.15em] uppercase px-2 py-0.5 border border-white/10 bg-white/[0.03] text-[#9aa8bc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
