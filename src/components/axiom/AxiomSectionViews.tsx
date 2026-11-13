"use client";

import React, { useState } from "react";
import Link from "next/link";
import { allProjects, getMythicProjects } from "@/lib/projects";
import { getAxiomSpec } from "@/lib/axiom-specs";
import { siteConfig } from "@/lib/config";

/* ═══════════════════════════════════════════════════════════════════════════
   1. SYSTEMS INDEX (/tales) — INTERACTIVE PATCH MATRIX (ZERO PARAGRAPHS)
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomSystemsIndexView() {
  const [domain, setDomain] = useState<string>("ALL");
  const [query, setQuery] = useState<string>("");
  const [previewIdx, setPreviewIdx] = useState<number>(0);

  const domains = ["ALL", "SYSTEMS", "AI / ML", "DISTRIBUTED", "INTERFACE"];

  const items = allProjects
    .map((p, i) => ({ project: p, spec: getAxiomSpec(p, i), idx: i }))
    .filter((item) => {
      const matchesDomain = domain === "ALL" || item.spec.domain === domain;
      const matchesQuery =
        !query.trim() ||
        item.project.title.toLowerCase().includes(query.toLowerCase()) ||
        item.project.stack.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      return matchesDomain && matchesQuery;
    });

  const activeItem = items[previewIdx] || items[0] || {
    project: allProjects[0],
    spec: getAxiomSpec(allProjects[0], 0),
    idx: 0,
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
              §01 — INTERACTIVE SYSTEM DIRECTORY [16 NODES]
            </div>
            <h1
              className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              Architecture Matrix
            </h1>
          </div>

          {/* Interactive Filter & Instant Search Controls */}
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs tracking-[0.16em] uppercase">
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPreviewIdx(0);
              }}
              placeholder="FILTER STACK / NODE..."
              className="border-b border-zinc-950 bg-transparent py-1.5 px-1 text-xs font-mono text-zinc-950 placeholder:text-zinc-300 focus:outline-none focus:border-[#ff3b00] w-48"
            />
            {domains.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDomain(d);
                  setPreviewIdx(0);
                }}
                className={`cursor-pointer pb-1 transition-colors ${
                  domain === d
                    ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                    : "text-zinc-400 hover:text-zinc-950"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </header>

        {/* Live Hovered Node Strip */}
        <div className="py-8 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-[#ff3b00]" />
            <span className="text-zinc-400">ACTIVE BUS:</span>
            <span className="text-zinc-950 font-semibold">{activeItem.project.title}</span>
            <span className="text-zinc-400 hidden sm:inline">{activeItem.spec.equation}</span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500">
            {activeItem.spec.topology.map((t, i) => (
              <React.Fragment key={t}>
                <span className="text-zinc-950">{t}</span>
                {i < 3 && <span className="text-[#ff3b00]">→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Visual Matrix Rows */}
        <div className="divide-y divide-zinc-200">
          {items.map(({ project, spec, idx }, listIdx) => {
            const pct = 55 + ((idx * 19) % 42);
            return (
              <div
                key={project.slug}
                onMouseEnter={() => setPreviewIdx(listIdx)}
                className="group py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-zinc-50/60 transition-colors"
              >
                <div className="lg:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-zinc-400 group-hover:text-[#ff3b00]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <Link
                      href={`/tales/${project.slug}`}
                      className="text-2xl sm:text-3xl font-normal text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                      style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                    >
                      {project.title}
                    </Link>
                    <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400">
                      {spec.domain}
                    </div>
                  </div>
                </div>

                {/* Visual 4-Stage Pipeline Pills */}
                <div className="lg:col-span-5 flex items-center gap-2 overflow-x-auto">
                  {spec.topology.map((node, nIdx) => (
                    <React.Fragment key={node}>
                      <span className="font-mono text-[11px] text-zinc-600 border-b border-zinc-200 pb-0.5 whitespace-nowrap">
                        {node}
                      </span>
                      {nIdx < 3 && <span className="text-zinc-300 font-mono text-[10px]">→</span>}
                    </React.Fragment>
                  ))}
                </div>

                {/* Visual Metric Proportion Bar */}
                <div className="lg:col-span-2">
                  <div className="flex justify-between font-mono text-[10px] mb-1">
                    <span className="text-zinc-400">{spec.bounds[0]?.param}</span>
                    <span className="text-zinc-950 font-medium">{spec.bounds[0]?.value}</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100">
                    <div
                      className="h-full bg-zinc-950 group-hover:bg-[#ff3b00] transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <Link
                    href={`/tales/${project.slug}`}
                    className="font-mono text-xs tracking-[0.16em] uppercase text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                  >
                    OPEN UI →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   2. CORE PROOFS (/mythic) — INTERACTIVE 5-SYSTEM BENCHMARK COMPARATOR
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomProofsView() {
  const mythic = getMythicProjects();
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [activeNode, setActiveNode] = useState<number>(0);

  const current = mythic[selectedIdx] || mythic[0];
  const globalIdx = allProjects.findIndex((p) => p.slug === current.slug);
  const spec = getAxiomSpec(current, globalIdx >= 0 ? globalIdx : 0);

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#ff3b00] mb-3">
              §02 — FLAGSHIP ARCHITECTURE COMPARATOR
            </div>
            <h1
              className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              Core Proofs
            </h1>
          </div>

          {/* 5-Channel Selector Switch */}
          <div className="flex flex-wrap gap-6 font-mono text-xs tracking-[0.16em] uppercase">
            {mythic.map((m, idx) => (
              <button
                key={m.slug}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setActiveNode(0);
                }}
                className={`cursor-pointer pb-1.5 transition-colors ${
                  selectedIdx === idx
                    ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                    : "text-zinc-400 hover:text-zinc-950"
                }`}
              >
                0{idx + 1}. {m.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </header>

        {/* Interactive Flagship Stage Inspector */}
        <section className="py-16 border-b border-zinc-200">
          <div className="flex flex-wrap items-baseline justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-xs text-zinc-400 uppercase tracking-[0.18em]">
                {spec.domain} // {spec.equation}
              </div>
              <h2
                className="text-4xl sm:text-6xl font-normal mt-2"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                {current.title}
              </h2>
            </div>

            <Link
              href={`/tales/${current.slug}`}
              className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-950 hover:text-[#ff3b00] pb-1 border-b-2 border-[#ff3b00]"
            >
              LAUNCH FULL SANDBOX →
            </Link>
          </div>

          {/* Clickable 4-Node Schematic */}
          <div className="w-full overflow-x-auto py-4">
            <svg
              viewBox="0 0 1000 220"
              className="w-full min-w-[680px] h-auto select-none"
              role="img"
              aria-label={current.title}
            >
              <line x1={130} y1={110} x2={870} y2={110} stroke="#e4e4e7" strokeWidth="2" />
              <line
                x1={130}
                y1={110}
                x2={130 + activeNode * 246}
                y2={110}
                stroke="#ff3b00"
                strokeWidth="3"
              />
              {spec.topology.map((stage, sIdx) => {
                const cx = 130 + sIdx * 246;
                const isSelected = sIdx === activeNode;
                return (
                  <g
                    key={stage}
                    onClick={() => setActiveNode(sIdx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={cx}
                      cy={110}
                      r={28}
                      fill="#ffffff"
                      stroke={isSelected ? "#ff3b00" : "#09090b"}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                    />
                    <circle
                      cx={cx}
                      cy={110}
                      r={isSelected ? 6 : 3}
                      fill={isSelected ? "#ff3b00" : "#09090b"}
                    />
                    <text
                      x={cx}
                      y={66}
                      textAnchor="middle"
                      className="fill-zinc-400 font-mono text-[10px] tracking-[0.2em]"
                    >
                      0{sIdx + 1}
                    </text>
                    <text
                      x={cx}
                      y={165}
                      textAnchor="middle"
                      className={`font-mono text-xs ${
                        isSelected ? "fill-[#ff3b00] font-semibold" : "fill-zinc-800"
                      }`}
                    >
                      {stage}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 3 Empirical Bounds Bars */}
          <div className="mt-10 pt-8 border-t border-zinc-950 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {spec.bounds.map((b, bIdx) => (
              <div key={b.param}>
                <div className="flex justify-between font-mono text-xs uppercase tracking-[0.16em] mb-2">
                  <span className="text-zinc-400">{b.param}</span>
                  <span className="text-zinc-950 font-semibold">{b.value}</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-100">
                  <div
                    className="h-full bg-[#ff3b00]"
                    style={{ width: `${72 + ((selectedIdx * 11 + bIdx * 9) % 26)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   3. TOPOLOGY MAP (/map) — INTERACTIVE 2D COORDINATE RADAR
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomTopologyMapView() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [filterDomain, setFilterDomain] = useState<string>("ALL");

  const coords = [
    { x: 740, y: 110 },
    { x: 820, y: 145 },
    { x: 650, y: 175 },
    { x: 890, y: 85 },
    { x: 540, y: 260 },
    { x: 780, y: 215 },
    { x: 350, y: 310 },
    { x: 690, y: 135 },
    { x: 600, y: 195 },
    { x: 470, y: 225 },
    { x: 250, y: 375 },
    { x: 310, y: 340 },
    { x: 220, y: 405 },
    { x: 520, y: 155 },
    { x: 410, y: 280 },
    { x: 570, y: 240 },
  ];

  const activeProj = allProjects[selectedIdx] || allProjects[0];
  const activeSpec = getAxiomSpec(activeProj, selectedIdx);
  const activePt = coords[selectedIdx] || { x: 500, y: 250 };

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-10 border-b border-zinc-950 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
              §03 — INTERACTIVE 2D COORDINATE PLANE
            </div>
            <h1
              className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              System Topology
            </h1>
          </div>

          <div className="flex flex-wrap gap-5 font-mono text-xs tracking-[0.16em] uppercase">
            {["ALL", "SYSTEMS", "AI / ML", "DISTRIBUTED", "INTERFACE"].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilterDomain(d)}
                className={`cursor-pointer pb-1 ${
                  filterDomain === d
                    ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                    : "text-zinc-400 hover:text-zinc-950"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </header>

        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Interactive SVG Coordinate Plane */}
          <div className="lg:col-span-8 overflow-x-auto">
            <svg
              viewBox="0 0 1000 500"
              className="w-full min-w-[640px] h-auto select-none"
              role="img"
              aria-label="2D System Coordinate Plane"
            >
              {/* Axes */}
              <line x1={80} y1={450} x2={960} y2={450} stroke="#09090b" strokeWidth="1.5" />
              <line x1={80} y1={30} x2={80} y2={450} stroke="#09090b" strokeWidth="1.5" />

              {/* Crosshair on Selected Node */}
              <line
                x1={activePt.x}
                y1={30}
                x2={activePt.x}
                y2={450}
                stroke="#ff3b00"
                strokeWidth="0.75"
                strokeDasharray="4 4"
              />
              <line
                x1={80}
                y1={activePt.y}
                x2={960}
                y2={activePt.y}
                stroke="#ff3b00"
                strokeWidth="0.75"
                strokeDasharray="4 4"
              />

              {/* Vector Edges to Same-Domain Nodes */}
              {allProjects.map((p, idx) => {
                const sp = getAxiomSpec(p, idx);
                if (sp.domain !== activeSpec.domain || idx === selectedIdx) return null;
                const pt = coords[idx] || { x: 500, y: 250 };
                return (
                  <line
                    key={`edge-${p.slug}`}
                    x1={activePt.x}
                    y1={activePt.y}
                    x2={pt.x}
                    y2={pt.y}
                    stroke="#fed7aa"
                    strokeWidth="1.2"
                  />
                );
              })}

              {/* 16 Interactive Nodes */}
              {allProjects.map((p, idx) => {
                const pt = coords[idx] || { x: 500, y: 250 };
                const sp = getAxiomSpec(p, idx);
                const visible = filterDomain === "ALL" || sp.domain === filterDomain;
                const isSelected = idx === selectedIdx;

                return (
                  <g
                    key={p.slug}
                    onClick={() => setSelectedIdx(idx)}
                    className="cursor-pointer"
                    opacity={visible ? 1 : 0.18}
                  >
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={20}
                        fill="none"
                        stroke="#ff3b00"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 7 : 4.5}
                      fill={isSelected ? "#ff3b00" : "#09090b"}
                    />
                    <text
                      x={pt.x + 11}
                      y={pt.y + 4}
                      className={`font-mono text-[10px] ${
                        isSelected ? "fill-[#ff3b00] font-bold" : "fill-zinc-600"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} {p.title.split(" ")[0]}
                    </text>
                  </g>
                );
              })}

              <text
                x="520"
                y="485"
                textAnchor="middle"
                className="fill-zinc-400 font-mono text-[10px] tracking-[0.2em]"
              >
                X-AXIS: ARCHITECTURAL GRANULARITY →
              </text>
            </svg>
          </div>

          {/* Selected Node Live Inspector */}
          <div className="lg:col-span-4 border-t-2 border-zinc-950 pt-6 space-y-6">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#ff3b00]">
              NODE {String(selectedIdx + 1).padStart(2, "0")} // {activeSpec.domain}
            </div>
            <h2
              className="text-4xl font-normal"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              {activeProj.title}
            </h2>
            <div className="font-mono text-xs text-zinc-500">{activeSpec.equation}</div>

            {/* Visual Stage Strip */}
            <div className="space-y-2 pt-4 border-t border-zinc-200">
              {activeSpec.topology.map((stage, i) => (
                <div key={stage} className="flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-400">STAGE 0{i + 1}</span>
                  <span className="text-zinc-950 font-medium">{stage}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-200">
              <Link
                href={`/tales/${activeProj.slug}`}
                className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-950 hover:text-[#ff3b00] pb-1 border-b-2 border-[#ff3b00]"
              >
                OPEN ARCHITECTURE SANDBOX →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   4. CAPABILITY EQUALIZER (/techniques) — INTERACTIVE DOMAIN FADERS
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomTechniquesView() {
  const [activeDomainIdx, setActiveDomainIdx] = useState<number>(0);

  const domains = [
    {
      name: "SYSTEMS",
      title: "Low-Level Runtime & Memory Engines",
      capabilities: [
        { label: "Event-Loop & Epoll Multiplexing", score: 96 },
        { label: "Deterministic Zero-Copy Buffers", score: 92 },
        { label: "AST Parsing & Bytecode Tracing", score: 94 },
        { label: "Sub-Millisecond Cache Eviction", score: 95 },
      ],
    },
    {
      name: "AI / ML",
      title: "Multi-Stage Inference & Retrieval",
      capabilities: [
        { label: "Two-Tower Candidate Generation", score: 95 },
        { label: "Sub-Linear Vector Indexing", score: 93 },
        { label: "Streaming LLM Orchestration", score: 96 },
        { label: "Cross-Attention Ranking Pipelines", score: 91 },
      ],
    },
    {
      name: "DISTRIBUTED",
      title: "Consensus, Queues & State Sync",
      capabilities: [
        { label: "Idempotent Lease & Worker Queues", score: 95 },
        { label: "WebSocket State-Machine Authority", score: 97 },
        { label: "Cryptographic Session Isolation", score: 94 },
        { label: "Dead-Letter Replay Guarantees", score: 92 },
      ],
    },
    {
      name: "INTERFACE",
      title: "60FPS Spatial & Reactive Surfaces",
      capabilities: [
        { label: "GLSL & WebGL / Three.js Pipelines", score: 94 },
        { label: "Optimistic UI State Reconciliation", score: 98 },
        { label: "Local-First IndexedDB / SQLite Sync", score: 93 },
        { label: "Zero-Bloat Typography & Vector UI", score: 97 },
      ],
    },
  ];

  const current = domains[activeDomainIdx];
  const matchingProjects = allProjects.filter(
    (p, idx) => getAxiomSpec(p, idx).domain === current.name
  );

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
              §04 — INTERACTIVE CAPABILITY EQUALIZER
            </div>
            <h1
              className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              Engineering Axioms
            </h1>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-xs tracking-[0.16em] uppercase">
            {domains.map((d, idx) => (
              <button
                key={d.name}
                type="button"
                onClick={() => setActiveDomainIdx(idx)}
                className={`cursor-pointer pb-1.5 ${
                  activeDomainIdx === idx
                    ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                    : "text-zinc-400 hover:text-zinc-950"
                }`}
              >
                0{idx + 1}. {d.name}
              </button>
            ))}
          </div>
        </header>

        <div className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Capability Equalizer Bars */}
          <div className="lg:col-span-7 space-y-8">
            <h2
              className="text-3xl sm:text-4xl font-normal mb-8"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              {current.title}
            </h2>

            {current.capabilities.map((cap) => (
              <div key={cap.label}>
                <div className="flex justify-between font-mono text-xs uppercase tracking-[0.14em] mb-2">
                  <span className="text-zinc-950">{cap.label}</span>
                  <span className="text-[#ff3b00] font-semibold">{cap.score}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-100">
                  <div
                    className="h-full bg-zinc-950 transition-all duration-500"
                    style={{ width: `${cap.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Linked Systems in This Domain */}
          <div className="lg:col-span-5 border-t border-zinc-950 pt-6">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-6">
              VERIFIED IN {matchingProjects.length} PRODUCTION ARCHITECTURES
            </div>
            <div className="divide-y divide-zinc-200">
              {matchingProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/tales/${p.slug}`}
                  className="py-4 flex items-center justify-between group"
                >
                  <span
                    className="text-2xl text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                    style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                  >
                    {p.title}
                  </span>
                  <span className="font-mono text-xs text-zinc-400 group-hover:text-[#ff3b00]">
                    INSPECT →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   5. PRIMITIVES PATCHBOARD (/gear) — INTERACTIVE TECH-TO-PROJECT ROUTER
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomPrimitivesView() {
  const allTechs = Array.from(
    new Set(allProjects.flatMap((p) => p.stack))
  ).slice(0, 18);

  const [selectedTech, setSelectedTech] = useState<string>(allTechs[0] || "Python");

  const linkedProjects = allProjects.filter((p) =>
    p.stack.some((s) => s.toLowerCase() === selectedTech.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
            §05 — INTERACTIVE DEPENDENCY ROUTER
          </div>
          <h1
            className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
          >
            Toolchain Pinout
          </h1>
        </header>

        {/* Interactive Technology Switches */}
        <div className="py-10 border-b border-zinc-200 flex flex-wrap gap-x-8 gap-y-4">
          {allTechs.map((tech) => {
            const active = tech === selectedTech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(tech)}
                className={`font-mono text-sm tracking-[0.12em] uppercase pb-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[#ff3b00] text-[#ff3b00] font-semibold"
                    : "border-transparent text-zinc-400 hover:text-zinc-950"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Connected Systems for Selected Primitive */}
        <div className="py-14">
          <div className="font-mono text-xs tracking-[0.18em] uppercase text-zinc-400 mb-8">
            SYSTEMS WIRED TO [{selectedTech.toUpperCase()}] — {linkedProjects.length} ACTIVE NODES
          </div>

          <div className="divide-y divide-zinc-200 border-t border-zinc-950">
            {linkedProjects.map((p, idx) => {
              const spec = getAxiomSpec(p, idx);
              return (
                <Link
                  key={p.slug}
                  href={`/tales/${p.slug}`}
                  className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#ff3b00]">0{idx + 1}</span>
                    <span
                      className="text-3xl text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                      style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                    >
                      {p.title}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-zinc-500">{spec.equation}</div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-950 group-hover:text-[#ff3b00]">
                    OPEN SANDBOX →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   6. TELEMETRY BENCHMARKS (/shrines) — INTERACTIVE METRIC OSCILLOSCOPE
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomTelemetryView() {
  const [slot, setSlot] = useState<number>(0);

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
              §06 — EMPIRICAL TELEMETRY ANALYZER
            </div>
            <h1
              className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              System Benchmarks
            </h1>
          </div>

          <div className="flex gap-6 font-mono text-xs tracking-[0.16em] uppercase">
            {["PRIMARY BOUND", "THROUGHPUT / LATENCY", "SCALE INVARIANT"].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setSlot(idx)}
                className={`cursor-pointer pb-1.5 ${
                  slot === idx
                    ? "text-[#ff3b00] font-semibold border-b-2 border-[#ff3b00]"
                    : "text-zinc-400 hover:text-zinc-950"
                }`}
              >
                0{idx + 1}. {label}
              </button>
            ))}
          </div>
        </header>

        <div className="divide-y divide-zinc-200">
          {allProjects.map((p, idx) => {
            const spec = getAxiomSpec(p, idx);
            const bound = spec.bounds[slot % spec.bounds.length];
            const barWidth = 52 + ((idx * 17 + slot * 23) % 46);
            return (
              <Link
                key={p.slug}
                href={`/tales/${p.slug}`}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group"
              >
                <div className="md:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-zinc-400">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="text-2xl text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                    style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                  >
                    {p.title}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <div className="w-full h-1.5 bg-zinc-100">
                    <div
                      className="h-full bg-zinc-950 group-hover:bg-[#ff3b00] transition-all duration-300"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>

                <div className="md:col-span-3 flex justify-between md:justify-end items-baseline gap-4 font-mono text-xs">
                  <span className="text-zinc-400">{bound?.param}:</span>
                  <span className="text-zinc-950 font-semibold">{bound?.value}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   7. TRAJECTORY (/chronicles) — INTERACTIVE HORIZONTAL TIMELINE SCRUBBER
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomTrajectoryView() {
  const milestones = [
    {
      year: "2026",
      phase: "AUTONOMOUS & DISTRIBUTED SYSTEMS",
      focus: "Multi-Agent Research, Natural-Language SQL, Distributed Task Queues",
      nodes: ["zynon", "kairos", "distributed-task-queue", "communication-coach-ai"],
    },
    {
      year: "2025",
      phase: "RUNTIME ENGINES & NEURAL RANKING",
      focus: "C99 Epoll Key-Value Engine, Sub-ms AST Tracer, Two-Tower RecSys",
      nodes: ["tinyredis", "livescope", "pylotix", "feedrank-ai"],
    },
    {
      year: "2024",
      phase: "REAL-TIME STATE & 3D TELEMETRY",
      focus: "WebSocket Game Engines, RBAC Security Core, 3D Geospatial Radar",
      nodes: ["uno-multiplayer", "modular-auth", "border-sentinel-3d", "pgrkam-ai"],
    },
    {
      year: "2023",
      phase: "FULL-STACK & LOCAL-FIRST FOUNDATIONS",
      focus: "Audio Streaming UI, Local-First Knowledge Graphs, Cloud Sandboxes",
      nodes: ["spotify-clone", "stackoverflow-clone", "notelyte", "vibecode"],
    },
  ];

  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const active = milestones[selectedIdx];

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
            §07 — INTERACTIVE CHRONOLOGY SCRUBBER
          </div>
          <h1
            className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
          >
            Engineering Trajectory
          </h1>
        </header>

        {/* Interactive Timeline Scrubber */}
        <div className="py-14 border-b border-zinc-200">
          <div className="grid grid-cols-4 gap-4 border-t-2 border-zinc-950 pt-6">
            {milestones.map((m, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="text-left cursor-pointer group focus:outline-none"
                >
                  <div
                    className={`w-3 h-3 rounded-full mb-4 transition-colors ${
                      isSelected ? "bg-[#ff3b00]" : "bg-zinc-300 group-hover:bg-zinc-950"
                    }`}
                  />
                  <div
                    className={`text-4xl sm:text-6xl font-normal transition-colors ${
                      isSelected ? "text-[#ff3b00]" : "text-zinc-300 group-hover:text-zinc-950"
                    }`}
                    style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                  >
                    {m.year}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400 mt-2">
                    {m.phase}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Year Instrument */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-[#ff3b00]">
              EPOCH {active.year} // {active.phase}
            </div>
            <h2
              className="text-4xl font-normal mt-3"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              {active.focus}
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-zinc-950">
            {active.nodes.map((slug, idx) => {
              const proj = allProjects.find((p) => p.slug === slug) || allProjects[idx];
              const spec = getAxiomSpec(proj, idx);
              return (
                <Link
                  key={proj.slug}
                  href={`/tales/${proj.slug}`}
                  className="py-5 flex items-center justify-between group"
                >
                  <div>
                    <div
                      className="text-2xl text-zinc-950 group-hover:text-[#ff3b00] transition-colors"
                      style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                    >
                      {proj.title}
                    </div>
                    <div className="font-mono text-xs text-zinc-400">{spec.equation}</div>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-950 group-hover:text-[#ff3b00]">
                    INSPECT →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   8. DIRECT LINE (/council) — INTERACTIVE DISPATCH CONSOLE
   ═══════════════════════════════════════════════════════════════════════════ */
export function AxiomDirectView() {
  const intents = [
    "SYSTEMS ARCHITECTURE",
    "AI / ML INFRASTRUCTURE",
    "DISTRIBUTED BACKEND",
    "DIRECT COLLABORATION",
  ];
  const [selectedIntent, setSelectedIntent] = useState<string>(intents[0]);
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 pt-24 pb-32">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">
        <header className="pt-8 pb-12 border-b border-zinc-950">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-3">
            §08 — INTERACTIVE SIGNAL DISPATCH
          </div>
          <h1
            className="text-5xl sm:text-7xl font-normal tracking-[-0.03em]"
            style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
          >
            Direct Channel
          </h1>
        </header>

        {/* Interactive Signal Subject Selector */}
        <div className="py-14 border-b border-zinc-200">
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-6">
            01 // SELECT TRANSMISSION PROTOCOL
          </div>
          <div className="flex flex-wrap gap-8">
            {intents.map((intent) => {
              const active = selectedIntent === intent;
              return (
                <button
                  key={intent}
                  type="button"
                  onClick={() => setSelectedIntent(intent)}
                  className={`font-mono text-xs tracking-[0.18em] uppercase pb-2 border-b-2 cursor-pointer transition-colors ${
                    active
                      ? "border-[#ff3b00] text-[#ff3b00] font-semibold"
                      : "border-zinc-200 text-zinc-400 hover:text-zinc-950"
                  }`}
                >
                  {intent}
                </button>
              );
            })}
          </div>
        </div>

        {/* One-Click Dispatch & Copy Endpoint */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-4">
              02 // PRIMARY ENDPOINT (PROTOCOL: {selectedIntent})
            </div>
            <a
              href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                `[${selectedIntent}] Inquiry for Udit Awasthi`
              )}`}
              className="text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-zinc-950 hover:text-[#ff3b00] transition-colors break-all underline decoration-1 underline-offset-8"
              style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-8 font-mono text-xs tracking-[0.18em] uppercase">
            <button
              type="button"
              onClick={handleCopy}
              className="pb-1.5 border-b-2 border-zinc-950 text-zinc-950 hover:text-[#ff3b00] hover:border-[#ff3b00] cursor-pointer transition-colors"
            >
              {copied ? "✓ ENDPOINT COPIED" : "COPY EMAIL"}
            </button>

            <a
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
              className="pb-1.5 border-b border-zinc-300 text-zinc-600 hover:text-zinc-950"
            >
              GITHUB ↗
            </a>

            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="pb-1.5 border-b border-zinc-300 text-zinc-600 hover:text-zinc-950"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
