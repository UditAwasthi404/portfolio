"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import type { EnrichedProject } from "@/lib/projects";
import { allProjects, getAdjacentProjects } from "@/lib/projects";
import { getAxiomSpec } from "@/lib/axiom-specs";

interface Props {
  project: EnrichedProject;
  prev?: EnrichedProject;
  next?: EnrichedProject;
}

export function AxiomProjectDetail({ project, prev: prevProp, next: nextProp }: Props) {
  const index = Math.max(0, allProjects.findIndex((p) => p.slug === project.slug));
  const adjacent = getAdjacentProjects(project.slug);
  const prev = prevProp || adjacent.prev;
  const next = nextProp || adjacent.next;
  const spec = getAxiomSpec(project, index);

  const [activeStage, setActiveStage] = useState<number>(0);
  const [autoStream, setAutoStream] = useState<boolean>(true);
  const [faultInjected, setFaultInjected] = useState<boolean>(false);
  const [payloadScale, setPayloadScale] = useState<number>(50); // 10 - 100
  const [activeLayerIdx, setActiveLayerIdx] = useState<number>(0);
  const [selectedStackIdx, setSelectedStackIdx] = useState<number>(0);
  const [pulseCount, setPulseCount] = useState<number>(128);

  useEffect(() => {
    if (!autoStream) return;
    const interval = setInterval(() => {
      setActiveStage((prevStage) => (prevStage + 1) % 4);
      setPulseCount((c) => c + 1);
    }, 650);
    return () => clearInterval(interval);
  }, [autoStream]);

  // Derived interactive telemetry values
  const stageLatency = Math.max(
    1,
    Math.round((activeStage + 1) * 2.4 + (payloadScale / 18) * (faultInjected ? 1.8 : 1))
  );
  const throughputGbps = ((110 - payloadScale * 0.35) * (faultInjected ? 0.72 : 1) * 0.14).toFixed(2);
  const memoryMb = Math.round(24 + payloadScale * 1.6 + activeStage * 8);

  return (
    <div className="min-h-screen bg-white text-zinc-950 selection:bg-[#ff3b00] selection:text-white pt-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20">

        {/* ═══════════════ TOP SYSTEM BAR & QUICK CHANNEL HOPPER ═══════════════ */}
        <div className="pt-10 pb-6 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.16em] uppercase">
          <div className="flex items-center gap-6">
            <Link
              href="/tales"
              className="text-zinc-400 hover:text-zinc-950 transition-colors"
            >
              ← ALL SYSTEMS
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="text-zinc-950 font-semibold">
              NODE.{String(index + 1).padStart(2, "0")} // {spec.domain}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href={`/tales/${prev.slug}`}
              className="text-zinc-400 hover:text-zinc-950 transition-colors"
            >
              ← PREV
            </Link>
            <Link
              href={`/tales/${next.slug}`}
              className="text-zinc-950 hover:text-[#ff3b00] transition-colors"
            >
              NEXT →
            </Link>
          </div>
        </div>

        {/* ═══════════════ §01. SYSTEM HEADER & INTERACTIVE CONTROL BAR ═══════════════ */}
        <header className="py-14 border-b border-zinc-950">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-[#ff3b00] mb-3">
                {spec.equation}
              </div>
              <h1
                className="text-5xl sm:text-7xl font-normal tracking-[-0.03em] leading-[0.95]"
                style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
              >
                {project.title}
              </h1>
            </div>

            {/* Interactive Hardware-Style Toggle Switches */}
            <div className="flex flex-wrap items-center gap-8 font-mono text-xs tracking-[0.16em] uppercase">
              <button
                type="button"
                onClick={() => setAutoStream((s) => !s)}
                className={`cursor-pointer pb-1.5 border-b-2 transition-colors flex items-center gap-2 ${
                  autoStream
                    ? "border-[#ff3b00] text-zinc-950 font-semibold"
                    : "border-zinc-300 text-zinc-400 hover:text-zinc-950"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    autoStream ? "bg-[#ff3b00] animate-ping" : "bg-zinc-300"
                  }`}
                />
                <span>{autoStream ? "STREAM: LIVE" : "STREAM: MANUAL"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAutoStream(false);
                  setActiveStage((s) => (s + 1) % 4);
                  setPulseCount((c) => c + 1);
                }}
                className="cursor-pointer pb-1.5 border-b border-zinc-300 text-zinc-600 hover:text-zinc-950 hover:border-zinc-950 transition-colors"
              >
                STEP PACKET [{activeStage + 1}/4] →
              </button>

              <button
                type="button"
                onClick={() => setFaultInjected((f) => !f)}
                className={`cursor-pointer pb-1.5 border-b-2 transition-colors ${
                  faultInjected
                    ? "border-[#ff3b00] text-[#ff3b00] font-semibold"
                    : "border-transparent text-zinc-400 hover:text-zinc-950"
                }`}
              >
                {faultInjected ? "⚡ FAULT RECOVERY: ON" : "INJECT FAULT"}
              </button>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pb-1.5 border-b border-zinc-950 text-zinc-950 hover:text-[#ff3b00] hover:border-[#ff3b00] transition-colors"
                >
                  GITHUB REPO ↗
                </a>
              )}
            </div>
          </div>
        </header>

        {/* ═══════════════ §02. INTERACTIVE PACKET SIMULATOR & PIPELINE CANVAS ═══════════════ */}
        <section className="py-16 md:py-24 border-b border-zinc-200">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-400 mb-6">
            <span>§01 — INTERACTIVE SIGNAL FLOW TOPOLOGY (CLICK NODES TO INSPECT)</span>
            <span className="text-zinc-950">
              PACKET #{pulseCount} · INVARIANT: {spec.invariant}
            </span>
          </div>

          {/* Open-Air Vector Pipeline Simulator */}
          <div className="w-full overflow-x-auto py-4">
            <svg
              viewBox="0 0 1120 300"
              className="w-full min-w-[760px] h-auto select-none"
              role="img"
              aria-label={`Interactive pipeline for ${project.title}`}
            >
              {/* Vertical Calibration Guides */}
              {[140, 420, 700, 980].map((x, idx) => (
                <g key={x}>
                  <line x1={x} y1={20} x2={x} y2={260} stroke="#f4f4f5" strokeWidth="1" />
                  <text
                    x={x}
                    y={280}
                    textAnchor="middle"
                    className="fill-zinc-300 font-mono text-[9px] tracking-[0.2em]"
                  >
                    T+{idx * stageLatency}ms
                  </text>
                </g>
              ))}

              {/* Primary Data Bus */}
              <line x1={140} y1={135} x2={980} y2={135} stroke="#e4e4e7" strokeWidth="2" />
              <line
                x1={140}
                y1={135}
                x2={140 + activeStage * 280}
                y2={135}
                stroke="#ff3b00"
                strokeWidth="3"
              />

              {/* Fault-Recovery Bypass Bus (activates when faultInjected is toggled) */}
              <path
                d="M 140 135 C 280 35, 840 35, 980 135"
                fill="none"
                stroke={faultInjected ? "#ff3b00" : "#e4e4e7"}
                strokeWidth={faultInjected ? "2" : "1"}
                strokeDasharray="6 6"
              />
              <text
                x="560"
                y="45"
                textAnchor="middle"
                className={`font-mono text-[10px] tracking-[0.2em] uppercase ${
                  faultInjected ? "fill-[#ff3b00] font-semibold" : "fill-zinc-400"
                }`}
              >
                {faultInjected
                  ? "FAILOVER CIRCUIT ENGAGED · ZERO-DATA-LOSS REPLAY"
                  : `INVARIANT GUARD: ${spec.invariant}`}
              </text>

              {/* 4 Interactive Stage Nodes */}
              {spec.topology.map((stageName, idx) => {
                const cx = 140 + idx * 280;
                const cy = 135;
                const isCurrent = idx === activeStage;
                const isDone = idx <= activeStage;

                return (
                  <g
                    key={stageName}
                    onClick={() => {
                      setAutoStream(false);
                      setActiveStage(idx);
                    }}
                    className="cursor-pointer"
                  >
                    {isCurrent && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={46}
                        fill="none"
                        stroke="#ff3b00"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                    )}

                    <circle
                      cx={cx}
                      cy={cy}
                      r={32}
                      fill="#ffffff"
                      stroke={isCurrent ? "#ff3b00" : isDone ? "#09090b" : "#d4d4d8"}
                      strokeWidth={isCurrent ? "2.5" : "1.5"}
                    />

                    <circle
                      cx={cx}
                      cy={cy}
                      r={isCurrent ? 7 : 3.5}
                      fill={isCurrent ? "#ff3b00" : isDone ? "#09090b" : "#a1a1aa"}
                    />

                    <text
                      x={cx}
                      y={cy - 48}
                      textAnchor="middle"
                      className={`font-mono text-[10px] tracking-[0.2em] ${
                        isCurrent ? "fill-[#ff3b00] font-bold" : "fill-zinc-400"
                      }`}
                    >
                      STAGE 0{idx + 1}
                    </text>

                    <text
                      x={cx}
                      y={cy + 60}
                      textAnchor="middle"
                      className={`font-mono text-[13px] ${
                        isCurrent ? "fill-zinc-950 font-semibold" : "fill-zinc-500"
                      }`}
                    >
                      {stageName}
                    </text>

                    <text
                      x={cx}
                      y={cy + 82}
                      textAnchor="middle"
                      className="fill-zinc-400 font-mono text-[10px] tracking-[0.12em]"
                    >
                      [{spec.primitives[idx] || project.stack[idx] || "MODULE"}]
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Payload Slider + Live Telemetry Gauges (Unboxed Horizontal Strip) */}
          <div className="mt-10 pt-10 border-t border-zinc-950 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Payload / Concurrency Slider */}
            <div className="md:col-span-4">
              <div className="flex justify-between font-mono text-[11px] tracking-[0.16em] uppercase mb-2.5">
                <span className="text-zinc-400">PAYLOAD INTENSITY</span>
                <span className="text-zinc-950 font-semibold">{payloadScale}x STREAM</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={payloadScale}
                onChange={(e) => setPayloadScale(Number(e.target.value))}
                aria-label="Payload Intensity"
                className="w-full accent-[#ff3b00] cursor-pointer h-1 bg-zinc-200 appearance-none"
              />
            </div>

            {/* Live Stage Readouts */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                  ACTIVE STAGE
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-zinc-950 truncate">
                  {spec.topology[activeStage]}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                  HOP LATENCY
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-[#ff3b00]">
                  {stageLatency} ms
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                  BUS BANDWIDTH
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-zinc-950">
                  {throughputGbps} GB/s
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                  HEAP FOOTPRINT
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-zinc-950">
                  {memoryMb} MB
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════ §03. INTERACTIVE LAYER ISOLATOR & STACK MATRIX ═══════════════ */}
        <section className="py-16 md:py-24 border-b border-zinc-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            {/* Left 6 Cols: Interactive Layer Solo Selector (Replaces Text Blocks) */}
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-6">
                §02 — ARCHITECTURAL LAYER ISOLATOR [SOLO L01—L03]
              </div>

              {/* Layer Switch Buttons */}
              <div className="flex items-center gap-6 border-b border-zinc-950 pb-4 mb-8">
                {project.systemLayers.map((layer, lIdx) => {
                  const active = activeLayerIdx === lIdx;
                  return (
                    <button
                      key={layer.layer}
                      type="button"
                      onClick={() => setActiveLayerIdx(lIdx)}
                      className={`font-mono text-xs tracking-[0.18em] uppercase cursor-pointer transition-colors ${
                        active
                          ? "text-[#ff3b00] font-semibold"
                          : "text-zinc-400 hover:text-zinc-950"
                      }`}
                    >
                      [L0{lIdx + 1}] {layer.layer}
                    </button>
                  );
                })}
              </div>

              {/* Visual Layer Depth Stack */}
              <div className="space-y-6">
                {project.systemLayers.map((layer, lIdx) => {
                  const isFocused = activeLayerIdx === lIdx;
                  const widthPct = 100 - lIdx * 12;
                  return (
                    <div
                      key={layer.layer}
                      onClick={() => setActiveLayerIdx(lIdx)}
                      className="cursor-pointer group"
                    >
                      <div className="flex items-baseline justify-between mb-2">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-xs tracking-[0.18em] ${
                              isFocused ? "text-[#ff3b00] font-semibold" : "text-zinc-400"
                            }`}
                          >
                            L0{lIdx + 1}
                          </span>
                          <span
                            className={`text-2xl tracking-tight transition-colors ${
                              isFocused
                                ? "text-zinc-950 font-normal"
                                : "text-zinc-400 group-hover:text-zinc-950"
                            }`}
                            style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                          >
                            {layer.layer}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {layer.role}
                        </span>
                      </div>

                      {/* Visual Plane Bar */}
                      <div className="w-full h-2 bg-zinc-100 relative">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isFocused ? "bg-[#ff3b00]" : "bg-zinc-300 group-hover:bg-zinc-600"
                          }`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Empirical Bounds Gauges */}
              <div className="mt-14 pt-8 border-t border-zinc-200 grid grid-cols-3 gap-6">
                {spec.bounds.map((b) => (
                  <div key={b.param}>
                    <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-400">
                      {b.param}
                    </div>
                    <div
                      className="mt-1 text-2xl sm:text-3xl font-normal text-zinc-950"
                      style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                    >
                      {b.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: Interactive Stack-to-Primitive Routing Matrix */}
            <div className="lg:col-span-6">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-400 mb-6">
                §03 — DEPENDENCY PINOUT MATRIX (CLICK PRIMITIVE TO TRACE)
              </div>

              {/* Stack Selector Pills (Unboxed Hairline Underlines) */}
              <div className="flex flex-wrap gap-x-6 gap-y-3 pb-6 border-b border-zinc-950">
                {project.stack.map((tech, tIdx) => {
                  const isSelected = selectedStackIdx === tIdx;
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => setSelectedStackIdx(tIdx)}
                      className={`font-mono text-xs tracking-[0.14em] uppercase pb-1 border-b-2 transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[#ff3b00] text-[#ff3b00] font-semibold"
                          : "border-transparent text-zinc-500 hover:text-zinc-950"
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>

              {/* Interactive SVG Pinout Router */}
              <div className="pt-6">
                <svg
                  viewBox="0 0 540 220"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Dependency Pinout Matrix"
                >
                  {/* Left Column: Stack Modules */}
                  {project.stack.slice(0, 5).map((tech, sIdx) => {
                    const y1 = 30 + sIdx * 40;
                    const isFocused = selectedStackIdx === sIdx;
                    return (
                      <g
                        key={tech}
                        onClick={() => setSelectedStackIdx(sIdx)}
                        className="cursor-pointer"
                      >
                        {/* Routing Bezier Curves to Primitives on the Right */}
                        {spec.primitives.map((prim, pIdx) => {
                          const y2 = 35 + pIdx * 48;
                          const activeWire =
                            isFocused || (sIdx + pIdx) % 2 === selectedStackIdx % 2;
                          return (
                            <path
                              key={`${tech}-${prim}`}
                              d={`M 145 ${y1} C 270 ${y1}, 270 ${y2}, 385 ${y2}`}
                              fill="none"
                              stroke={
                                isFocused
                                  ? "#ff3b00"
                                  : activeWire
                                  ? "#d4d4d8"
                                  : "#f4f4f5"
                              }
                              strokeWidth={isFocused ? "1.8" : "1"}
                            />
                          );
                        })}

                        <circle
                          cx={145}
                          cy={y1}
                          r={isFocused ? 5 : 3}
                          fill={isFocused ? "#ff3b00" : "#09090b"}
                        />
                        <text
                          x={130}
                          y={y1 + 4}
                          textAnchor="end"
                          className={`font-mono text-[11px] ${
                            isFocused ? "fill-[#ff3b00] font-semibold" : "fill-zinc-600"
                          }`}
                        >
                          {tech}
                        </text>
                      </g>
                    );
                  })}

                  {/* Right Column: Core Primitives */}
                  {spec.primitives.map((prim, pIdx) => {
                    const y2 = 35 + pIdx * 48;
                    return (
                      <g key={prim}>
                        <circle cx={385} cy={y2} r={4} fill="#09090b" />
                        <text
                          x={400}
                          y={y2 + 4}
                          className="fill-zinc-950 font-mono text-[11px] font-medium"
                        >
                          {prim}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

          </div>
        </section>

        {/* ═══════════════ §04. EMPIRICAL METRIC GAUGES ═══════════════ */}
        <section className="py-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            {project.metrics.map((m, mIdx) => {
              const fillWidth = 68 + ((mIdx * 13 + index * 7) % 30);
              return (
                <div key={m.label} className="border-t border-zinc-950 pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
                      0{mIdx + 1} // {m.label}
                    </span>
                    <span
                      className="text-3xl font-normal text-zinc-950"
                      style={{ fontFamily: "var(--font-instrument), Georgia, serif" }}
                    >
                      {m.value}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-zinc-100 mt-3">
                    <div
                      className="h-full bg-[#ff3b00]"
                      style={{ width: `${fillWidth}%` }}
                    />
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

export default AxiomProjectDetail;

