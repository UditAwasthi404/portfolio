"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { allProjects } from "@/lib/projects";
import { getAxiomSpec } from "@/lib/axiom-specs";

const DOMAINS = ["ALL", "SYSTEMS", "AI / ML", "DISTRIBUTED", "INTERFACE"] as const;

export function AxiomHomeView() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [domainFilter, setDomainFilter] = useState<(typeof DOMAINS)[number]>("ALL");
  const [activeStage, setActiveStage] = useState<number>(0);
  const [simRunning, setSimRunning] = useState<boolean>(true);
  const [loadLevel, setLoadLevel] = useState<number>(64); // 1 to 100
  const [tick, setTick] = useState<number>(0);

  const activeProject = allProjects[activeIndex] || allProjects[0];
  const activeSpec = getAxiomSpec(activeProject, activeIndex);

  // Auto-advance packet stage when simulation is running
  useEffect(() => {
    if (!simRunning) return;
    const speed = Math.max(260, 950 - loadLevel * 6);
    const id = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % 4);
      setTick((t) => (t + 1) % 1000);
    }, speed);
    return () => clearInterval(id);
  }, [simRunning, loadLevel]);

  const filteredProjects = allProjects
    .map((p, idx) => ({ project: p, spec: getAxiomSpec(p, idx), idx }))
    .filter((item) => domainFilter === "ALL" || item.spec.domain === domainFilter);

  // Compute live simulated telemetry numbers from loadLevel
  const rps = Math.round(loadLevel * 145 + (activeIndex + 1) * 80);
  const latencyMs = Math.max(1, Math.round(4 + (loadLevel * loadLevel) / 420 + (activeIndex % 5)));
  const efficiency = Math.min(99.9, +(98.4 + ((100 - loadLevel) * 0.012)).toFixed(2));

  return (
    <div className="min-h-screen bg-white text-zinc-950 selection:bg-[#ff3b00] selection:text-white pt-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">

        {/* ═══════════════ §01. COMPACT INSTRUMENT HEADER & VERNIER TUNER ═══════════════ */}
        <section className="pt-14 pb-16 border-b border-zinc-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-zinc-400 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#ff3b00]" />
                <span>UDIT AWASTHI · INTERACTIVE ARCHITECTURE CONSOLE</span>
              </div>
              <h1
                className="text-4xl sm:text-6xl font-normal tracking-[-0.03em] leading-[0.98]"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                System Synthesizer <span className="italic text-[#ff3b00]">&amp;</span> Live Topology
              </h1>
            </div>

            {/* Interactive Transport & Mode Bar (Unboxed) */}
            <div className="flex flex-wrap items-center gap-8 font-mono text-xs tracking-[0.16em] uppercase">
              <button
                type="button"
                onClick={() => setSimRunning((s) => !s)}
                className="flex items-center gap-2.5 text-zinc-950 hover:text-[#ff3b00] transition-colors cursor-pointer pb-1 border-b-2 border-zinc-950"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    simRunning ? "bg-[#ff3b00] animate-ping" : "bg-zinc-400"
                  }`}
                />
                <span>{simRunning ? "SIGNAL: RUNNING" : "SIGNAL: PAUSED"}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveStage((s) => (s + 1) % 4)}
                className="text-zinc-500 hover:text-zinc-950 transition-colors cursor-pointer pb-1 border-b border-transparent hover:border-zinc-950"
              >
                STEP NODE [{activeStage + 1}/4] →
              </button>

              <Link
                href="/map"
                className="text-zinc-500 hover:text-[#ff3b00] transition-colors pb-1 border-b border-transparent hover:border-[#ff3b00]"
              >
                2D MATRIX MAP ↗
              </Link>
            </div>
          </div>

          {/* ─── VERNIER RULER: 16-SYSTEM SCRUBBER ─── */}
          <div className="mt-14">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
              <span>SELECT SYSTEM CHANNEL [01 — 16]</span>
              <span className="text-zinc-950">
                CH.{String(activeIndex + 1).padStart(2, "0")} // {activeProject.title.toUpperCase()}
              </span>
            </div>

            {/* Open-Air Vernier Scale */}
            <div className="relative pt-4 pb-2 border-t border-zinc-950">
              <div className="grid grid-cols-8 sm:grid-cols-16 gap-1">
                {allProjects.map((proj, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        setActiveStage(0);
                      }}
                      className="group flex flex-col items-start text-left cursor-pointer py-2 focus:outline-none"
                    >
                      {/* Tick mark */}
                      <div
                        className={`w-full h-1 transition-all mb-3 ${
                          isSelected
                            ? "bg-[#ff3b00]"
                            : "bg-zinc-200 group-hover:bg-zinc-500"
                        }`}
                      />
                      <span
                        className={`font-mono text-xs tracking-[0.1em] transition-colors ${
                          isSelected
                            ? "text-[#ff3b00] font-semibold"
                            : "text-zinc-400 group-hover:text-zinc-950"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-mono text-[10px] truncate max-w-full mt-1 transition-colors ${
                          isSelected
                            ? "text-zinc-950 font-medium"
                            : "text-zinc-400 group-hover:text-zinc-700"
                        }`}
                      >
                        {proj.title.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ §02. INTERACTIVE NODE PLAYGROUND & LIVE SIGNAL OSCILLOSCOPE ═══════════════ */}
        <section className="py-16 md:py-24 border-b border-zinc-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">

            {/* Left 4 Cols: Tactile Control Dials & Sliders */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-10">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
                  <span>ACTIVE CHANNEL</span>
                  <span className="text-[#ff3b00]">{activeSpec.domain}</span>
                </div>

                <Link href={`/tales/${activeProject.slug}`} className="group block">
                  <h2
                    className="text-4xl sm:text-5xl font-normal tracking-tight text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                    style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                  >
                    {activeProject.title}
                  </h2>
                </Link>

                <p className="mt-2 font-mono text-xs text-zinc-500 tracking-wide">
                  {activeSpec.equation}
                </p>
              </div>

              {/* Interactive Stress / Load Slider */}
              <div className="pt-6 border-t border-zinc-200">
                <div className="flex justify-between items-baseline font-mono text-[11px] tracking-[0.16em] uppercase mb-3">
                  <span className="text-zinc-500">CONCURRENCY STRESS TUNER</span>
                  <span className="text-zinc-950 font-semibold">{loadLevel}% LOAD</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  value={loadLevel}
                  onChange={(e) => setLoadLevel(Number(e.target.value))}
                  aria-label="Concurrency Stress Tuner"
                  className="w-full accent-[#ff3b00] cursor-pointer h-1 bg-zinc-200 appearance-none"
                />
                <div className="flex justify-between font-mono text-[10px] text-zinc-400 mt-2">
                  <span>IDLE (5%)</span>
                  <span>NOMINAL (50%)</span>
                  <span>SATURATION (100%)</span>
                </div>
              </div>

              {/* Live Visual Telemetry Bars (No Boxy Cards — Pure Hairline Meters) */}
              <div className="space-y-5 pt-6 border-t border-zinc-200">
                <div>
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] mb-1.5">
                    <span className="text-zinc-400">THROUGHPUT</span>
                    <span className="text-zinc-950 font-semibold">{rps.toLocaleString()} REQ/S</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 overflow-hidden">
                    <div
                      className="h-full bg-zinc-950 transition-all duration-300"
                      style={{ width: `${Math.min(100, loadLevel)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] mb-1.5">
                    <span className="text-zinc-400">STAGE P99 LATENCY</span>
                    <span className="text-[#ff3b00] font-semibold">{latencyMs} ms</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 overflow-hidden">
                    <div
                      className="h-full bg-[#ff3b00] transition-all duration-300"
                      style={{ width: `${Math.min(100, latencyMs * 3.2)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] mb-1.5">
                    <span className="text-zinc-400">DETERMINISTIC STABILITY</span>
                    <span className="text-zinc-950 font-semibold">{efficiency}%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 overflow-hidden">
                    <div
                      className="h-full bg-zinc-950 transition-all duration-300"
                      style={{ width: `${efficiency}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Direct Action Controls */}
              <div className="pt-6 border-t border-zinc-200 flex items-center gap-8 font-mono text-xs tracking-[0.18em] uppercase">
                <Link
                  href={`/tales/${activeProject.slug}`}
                  className="text-zinc-950 font-semibold hover:text-[#ff3b00] transition-colors pb-1 border-b-2 border-[#ff3b00]"
                >
                  OPEN FULL SANDBOX →
                </Link>
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-400 hover:text-zinc-950 transition-colors"
                  >
                    SOURCE ↗
                  </a>
                )}
              </div>
            </div>

            {/* Right 8 Cols: Interactive Vector Node Schematic & Signal Waveform */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400 mb-4">
                <span>CLICK ANY NODE [01—04] TO INSPECT STAGE STATE</span>
                <span className="text-zinc-950">
                  ACTIVE STAGE: 0{activeStage + 1} · {activeSpec.topology[activeStage]}
                </span>
              </div>

              {/* Interactive SVG Circuit Canvas */}
              <div className="w-full overflow-x-auto pb-4">
                <svg
                  viewBox="0 0 880 310"
                  className="w-full min-w-[660px] h-auto select-none"
                  role="img"
                  aria-label={`Interactive topology for ${activeProject.title}`}
                >
                  {/* Subtle Drafting Crosshairs */}
                  {[110, 330, 550, 770].map((cx) => (
                    <g key={cx}>
                      <line
                        x1={cx}
                        y1={20}
                        x2={cx}
                        y2={230}
                        stroke="#f4f4f5"
                        strokeWidth="1"
                      />
                      <line
                        x1={cx - 12}
                        y1={115}
                        x2={cx + 12}
                        y2={115}
                        stroke="#e4e4e7"
                        strokeWidth="1"
                      />
                    </g>
                  ))}

                  {/* Main Horizontal Signal Bus */}
                  <line
                    x1={110}
                    y1={115}
                    x2={770}
                    y2={115}
                    stroke="#e4e4e7"
                    strokeWidth="2"
                  />

                  {/* Active Signal Progress Line */}
                  <line
                    x1={110}
                    y1={115}
                    x2={110 + activeStage * 220}
                    y2={115}
                    stroke="#ff3b00"
                    strokeWidth="2.5"
                  />

                  {/* Feedback Loop Arc */}
                  <path
                    d="M 770 115 C 770 25, 110 25, 110 115"
                    fill="none"
                    stroke={activeStage === 3 ? "#ff3b00" : "#d4d4d8"}
                    strokeWidth="1.2"
                    strokeDasharray="5 5"
                  />
                  <text
                    x="440"
                    y="38"
                    textAnchor="middle"
                    className="fill-zinc-400 font-mono text-[10px] tracking-[0.22em] uppercase"
                  >
                    INVARIANT: {activeSpec.invariant}
                  </text>

                  {/* 4 Clickable Pipeline Nodes */}
                  {activeSpec.topology.map((stageName, sIdx) => {
                    const cx = 110 + sIdx * 220;
                    const cy = 115;
                    const isCurrent = sIdx === activeStage;
                    const isPassed = sIdx <= activeStage;

                    return (
                      <g
                        key={stageName}
                        onClick={() => {
                          setActiveStage(sIdx);
                          setSimRunning(false);
                        }}
                        className="cursor-pointer"
                      >
                        {/* Outer Pulse Ring on Active Stage */}
                        {isCurrent && (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={40}
                            fill="none"
                            stroke="#ff3b00"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                        )}

                        {/* Node Circle */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={28}
                          fill="#ffffff"
                          stroke={isCurrent ? "#ff3b00" : isPassed ? "#09090b" : "#d4d4d8"}
                          strokeWidth={isCurrent ? "2.5" : "1.5"}
                        />

                        {/* Inner Core Dot */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isCurrent ? 6 : 3}
                          fill={isCurrent ? "#ff3b00" : isPassed ? "#09090b" : "#a1a1aa"}
                        />

                        {/* Stage Number Above */}
                        <text
                          x={cx}
                          y={cy - 44}
                          textAnchor="middle"
                          className={`font-mono text-[10px] tracking-[0.2em] ${
                            isCurrent ? "fill-[#ff3b00] font-bold" : "fill-zinc-400"
                          }`}
                        >
                          NODE 0{sIdx + 1}
                        </text>

                        {/* Stage Label Below */}
                        <text
                          x={cx}
                          y={cy + 56}
                          textAnchor="middle"
                          className={`font-mono text-[12px] tracking-[0.06em] ${
                            isCurrent ? "fill-zinc-950 font-semibold" : "fill-zinc-500"
                          }`}
                        >
                          {stageName}
                        </text>

                        {/* Associated Primitive Tag */}
                        <text
                          x={cx}
                          y={cy + 76}
                          textAnchor="middle"
                          className="fill-zinc-400 font-mono text-[10px] tracking-[0.1em]"
                        >
                          [{activeSpec.primitives[sIdx] || activeProject.stack[sIdx] || "CORE"}]
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom Live Waveform / Signal Analyzer Strip */}
                  <line x1={60} y1={265} x2={820} y2={265} stroke="#f4f4f5" strokeWidth="1" />
                  {Array.from({ length: 48 }).map((_, barIdx) => {
                    const x = 68 + barIdx * 15.8;
                    const phase = (barIdx + tick + activeStage * 7) % 12;
                    const h = Math.max(
                      4,
                      Math.round(
                        (Math.sin(phase * 0.65) + 1.2) * (6 + (loadLevel / 100) * 14)
                      )
                    );
                    const isHot = Math.floor(barIdx / 12) === activeStage;
                    return (
                      <rect
                        key={barIdx}
                        x={x}
                        y={265 - h / 2}
                        width={3}
                        height={h}
                        fill={isHot ? "#ff3b00" : "#d4d4d8"}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Interactive Stage Inspector Strip (Replaces Paragraphs with Clean UI Signals) */}
              <div className="mt-6 pt-6 border-t border-zinc-950 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {activeSpec.topology.map((stage, idx) => {
                  const isSelected = idx === activeStage;
                  const bound = activeSpec.bounds[idx % activeSpec.bounds.length];
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => {
                        setActiveStage(idx);
                        setSimRunning(false);
                      }}
                      className="text-left group cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? "bg-[#ff3b00]" : "bg-zinc-300 group-hover:bg-zinc-950"
                          }`}
                        />
                        <span className={isSelected ? "text-[#ff3b00] font-semibold" : "text-zinc-400"}>
                          STAGE 0{idx + 1}
                        </span>
                      </div>
                      <div
                        className={`mt-1.5 font-mono text-sm ${
                          isSelected ? "text-zinc-950 font-semibold" : "text-zinc-500 group-hover:text-zinc-950"
                        }`}
                      >
                        {stage}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-zinc-400">
                        {activeSpec.primitives[idx]} · {bound?.value}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ §03. VISUAL SYSTEM SWITCHBOARD (ZERO PARAGRAPHS) ═══════════════ */}
        <section className="py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-zinc-400 mb-2">
                §02 — VISUAL SWITCHBOARD [16 ARCHITECTURES]
              </div>
              <h2
                className="text-3xl sm:text-5xl font-normal tracking-tight"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                Interactive Patch Bay
              </h2>
            </div>

            {/* Domain Filter Switches */}
            <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.16em] uppercase">
              {DOMAINS.map((dom) => {
                const active = domainFilter === dom;
                return (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setDomainFilter(dom)}
                    className={`cursor-pointer transition-colors pb-1 ${
                      active
                        ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                        : "text-zinc-400 hover:text-zinc-950"
                    }`}
                  >
                    {dom}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open-Air Switchboard Rows (Visual Pipeline Nodes + Telemetry Gauge + Instant Patch) */}
          <div className="border-t border-zinc-950">
            {filteredProjects.map(({ project, spec, idx }) => {
              const isPatched = idx === activeIndex;
              const barPct = Math.min(100, 52 + ((idx * 17) % 45));

              return (
                <div
                  key={project.slug}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group grid grid-cols-1 lg:grid-cols-12 items-center gap-6 py-6 border-b border-zinc-200 transition-colors ${
                    isPatched ? "bg-zinc-50/70" : "hover:bg-zinc-50/40"
                  }`}
                >
                  {/* Col 1: Patch Button + Index */}
                  <div className="lg:col-span-3 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIndex(idx);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      title="Patch into Live Synthesizer"
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                        isPatched
                          ? "border-[#ff3b00] bg-[#ff3b00] text-white"
                          : "border-zinc-300 text-zinc-400 group-hover:border-zinc-950 group-hover:text-zinc-950"
                      }`}
                    >
                      <span className="font-mono text-[10px]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </button>

                    <div>
                      <Link
                        href={`/tales/${project.slug}`}
                        className="text-2xl font-normal tracking-tight text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                        style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                      >
                        {project.title}
                      </Link>
                      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400">
                        {spec.domain}
                      </div>
                    </div>
                  </div>

                  {/* Col 2: Visual 4-Node Mini-Topology (Replaces Text Descriptions!) */}
                  <div className="lg:col-span-5 flex items-center gap-2 overflow-x-auto py-1">
                    {spec.topology.map((node, nIdx) => (
                      <React.Fragment key={node}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveIndex(idx);
                            setActiveStage(nIdx);
                          }}
                          className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] whitespace-nowrap transition-colors cursor-pointer border-b ${
                            isPatched && activeStage === nIdx
                              ? "border-[#ff3b00] text-[#ff3b00] font-semibold"
                              : "border-zinc-200 text-zinc-500 hover:border-zinc-950 hover:text-zinc-950"
                          }`}
                        >
                          {node}
                        </button>
                        {nIdx < 3 && (
                          <span className="text-zinc-300 font-mono text-[10px]">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Col 3: Visual Performance Proportion Bar + Bound */}
                  <div className="lg:col-span-2 flex flex-col gap-1.5">
                    <div className="flex justify-between font-mono text-[10px] tracking-[0.12em]">
                      <span className="text-zinc-400">{spec.bounds[0]?.param}</span>
                      <span className="text-zinc-950 font-medium">{spec.bounds[0]?.value}</span>
                    </div>
                    <div className="w-full h-1 bg-zinc-100">
                      <div
                        className={`h-full transition-all ${
                          isPatched ? "bg-[#ff3b00]" : "bg-zinc-950"
                        }`}
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Col 4: Launch Sandbox Action */}
                  <div className="lg:col-span-2 flex lg:justify-end items-center gap-5 font-mono text-[11px] tracking-[0.16em] uppercase">
                    <Link
                      href={`/tales/${project.slug}`}
                      className="text-zinc-950 group-hover:text-[#ff3b00] transition-colors flex items-center gap-1.5"
                    >
                      <span>INSPECT UI</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}

export default AxiomHomeView;

