"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wind,
  Volume2,
  VolumeX,
  Film,
  Compass,
  Menu,
  X,
  Sparkles,
  Radar,
  Shield,
  Flame,
} from "lucide-react";
import { useTsushima, type SeasonFoliage } from "./TsushimaContext";
import { allProjects } from "@/lib/projects";

const TSUSHIMA_TABS = [
  { href: "/", label: "Sanctuary", kanji: "聖域" },
  { href: "/map", label: "Map", kanji: "地図" },
  { href: "/tales", label: "Journal", kanji: "譚", count: allProjects.length },
  { href: "/mythic", label: "Mythic", kanji: "伝承" },
  { href: "/techniques", label: "Techniques", kanji: "技" },
  { href: "/gear", label: "Gear", kanji: "装束" },
  { href: "/shrines", label: "Shrines", kanji: "社" },
  { href: "/chronicles", label: "Clan", kanji: "氏族" },
  { href: "/council", label: "Council", kanji: "評定" },
];

const BATMAN_TABS = [
  { href: "/", label: "Batcave", code: "01" },
  { href: "/map", label: "Gotham Grid", code: "02" },
  { href: "/tales", label: "Case Files", code: "03", count: allProjects.length },
  { href: "/mythic", label: "Protocols", code: "04" },
  { href: "/techniques", label: "Combat & Sonar", code: "05" },
  { href: "/gear", label: "Armory", code: "06" },
  { href: "/shrines", label: "Telemetry", code: "07" },
  { href: "/chronicles", label: "Wayne File", code: "08" },
  { href: "/council", label: "Bat-Signal", code: "09" },
];

const AXIOM_TABS = [
  { href: "/", label: "Index", code: "§01" },
  { href: "/tales", label: `Systems (${allProjects.length})`, code: "§02" },
  { href: "/mythic", label: "Proofs", code: "§03" },
  { href: "/map", label: "Topology", code: "§04" },
  { href: "/techniques", label: "Axioms", code: "§05" },
  { href: "/gear", label: "Primitives", code: "§06" },
  { href: "/shrines", label: "Telemetry", code: "§07" },
  { href: "/chronicles", label: "Trajectory", code: "§08" },
  { href: "/council", label: "Direct", code: "§09" },
];

const FOLIAGE_OPTIONS: { id: SeasonFoliage; label: string; dot: string }[] = [
  { id: "autumn", label: "Momiji Crimson", dot: "#c82829" },
  { id: "ginkgo", label: "Golden Forest", dot: "#e2b857" },
  { id: "sakura", label: "Omi Sakura", dot: "#f4b8c8" },
  { id: "ash", label: "Yarikawa Ash", dot: "#9e988e" },
];

export default function TsushimaNavbar() {
  const pathname = usePathname();
  const {
    realm,
    setRealm,
    detectiveVision,
    toggleDetectiveVision,
    batSignalActive,
    toggleBatSignal,
    kurosawaMode,
    toggleKurosawa,
    soundEnabled,
    toggleSound,
    foliage,
    setFoliage,
    summonGuidingWind,
    playKatanaSlash,
    playSonarPulse,
  } = useTsushima();

  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/tales" && pathname.startsWith("/work")) return true;
    return pathname === href || pathname.startsWith(href + "/");
  };

  /* ─────────────────────────────────────────────────────────────────────────
   * THEME III: AXIOM — PURE WHITE, ZERO BOXY WIDGETS, SWISS DATUM HEADER
   * ───────────────────────────────────────────────────────────────────────── */
  if (realm === "axiom") {
    return (
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200 text-zinc-950">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 h-20 flex items-center justify-between gap-8">
          {/* Left Identity */}
          <Link href="/" className="flex items-baseline gap-4 group">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#ff3b00] font-semibold">
              UA—2026
            </span>
            <span className="text-sm font-semibold tracking-[0.16em] uppercase text-zinc-950">
              Udit Awasthi
            </span>
            <span className="hidden sm:inline text-xs text-zinc-400 font-mono">
              / Systems &amp; AI Specification
            </span>
          </Link>

          {/* Center Unboxed Text Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {AXIOM_TABS.map((tab) => {
              const active = isActive(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className="group flex items-baseline gap-1.5 py-1 transition-colors"
                >
                  <span
                    className={`font-mono text-[10px] ${
                      active
                        ? "text-[#ff3b00] font-semibold"
                        : "text-zinc-400 group-hover:text-zinc-900"
                    }`}
                  >
                    {tab.code}
                  </span>
                  <span
                    className={`text-xs tracking-[0.12em] uppercase ${
                      active
                        ? "text-zinc-950 font-semibold underline decoration-[#ff3b00] decoration-2 underline-offset-8"
                        : "text-zinc-500 group-hover:text-zinc-950"
                    }`}
                  >
                    {tab.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Interactive System Status Pulse */}
          <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.16em] uppercase">
            <div className="hidden sm:flex items-center gap-2.5 text-zinc-500">
              <span className="w-2 h-2 rounded-full bg-[#ff3b00] animate-pulse" />
              <span>16 NODES ONLINE</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden text-zinc-950 ml-2"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="xl:hidden border-t border-zinc-200 bg-white px-6 py-8">
            <div className="flex flex-col gap-4">
              {AXIOM_TABS.map((tab) => (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between py-2 border-b border-zinc-100"
                >
                  <span className="text-sm font-medium tracking-[0.14em] uppercase text-zinc-950">
                    {tab.label}
                  </span>
                  <span className="font-mono text-xs text-[#ff3b00]">{tab.code}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    );
  }

  /* ─────────────────────────────────────────────────────────────────────────
   * THEME I (TSUSHIMA) & THEME II (BATMAN 3D) HEADER
   * ───────────────────────────────────────────────────────────────────────── */
  const isBatman = realm === "batman";
  const tabs = isBatman ? BATMAN_TABS : TSUSHIMA_TABS;

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-xl transition-colors duration-300"
      style={{
        background: isBatman
          ? "rgba(4, 7, 13, 0.90)"
          : "rgba(10, 11, 14, 0.86)",
        borderBottom: isBatman
          ? "1px solid rgba(245, 197, 24, 0.22)"
          : "1px solid rgba(226, 184, 87, 0.16)",
      }}
    >
      {/* Top Tri-Theme Switcher & Status Strip */}
      <div
        className="hidden lg:block"
        style={{
          borderBottom: isBatman
            ? "1px solid rgba(92, 225, 255, 0.12)"
            : "1px solid rgba(255, 255, 255, 0.05)",
          background: isBatman
            ? "rgba(2, 4, 9, 0.95)"
            : "rgba(6, 7, 10, 0.9)",
        }}
      >
        <div className="tsushima-container flex items-center justify-between py-2.5 text-[11px] tracking-[0.22em] uppercase">
          {/* Left: Tri-Realm Switcher */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] tracking-[0.28em] text-[#9a9488]">
              SELECT REALM [T]:
            </span>
            <div className="inline-flex items-center rounded-sm border border-white/15 bg-black/70 p-0.5">
              <button
                type="button"
                onClick={() => {
                  setRealm("tsushima");
                  playKatanaSlash();
                }}
                className={`flex items-center gap-2 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase transition-all ${
                  realm === "tsushima"
                    ? "bg-[#c82829] text-white shadow-[0_0_16px_rgba(200,40,41,0.5)]"
                    : "text-[#9a9488] hover:text-white"
                }`}
              >
                <Flame className="w-3 h-3" />
                <span>I · TSUSHIMA</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRealm("batman");
                  playSonarPulse();
                }}
                className={`flex items-center gap-2 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase transition-all ${
                  realm === "batman"
                    ? "bg-[#f5c518] text-[#05070b] shadow-[0_0_18px_rgba(245,197,24,0.55)]"
                    : "text-[#9a9488] hover:text-white"
                }`}
              >
                <Shield className="w-3 h-3" />
                <span>II · BATMAN 3D</span>
              </button>
              <button
                type="button"
                onClick={() => setRealm("axiom")}
                className="flex items-center gap-2 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9a9488] hover:bg-white hover:text-black transition-all"
              >
                <span>III · AXIOM (WHITE)</span>
              </button>
            </div>
          </div>

          {/* Right: Realm-Specific Controls */}
          <div className="flex items-center gap-4">
            {isBatman ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    toggleBatSignal();
                    playSonarPulse();
                  }}
                  className={`flex items-center gap-2 px-3 py-1 border text-[10px] tracking-[0.2em] transition-all ${
                    batSignalActive
                      ? "border-[#f5c518] bg-[#f5c518]/15 text-[#f5c518]"
                      : "border-white/15 text-[#8a99ad] hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>BAT-SIGNAL: {batSignalActive ? "LIT" : "OFF"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    summonGuidingWind();
                    playSonarPulse();
                  }}
                  className="flex items-center gap-2 px-3 py-1 border border-[#5ce1ff]/35 bg-[#5ce1ff]/10 text-[#5ce1ff] hover:bg-[#5ce1ff]/20 transition-all text-[10px] tracking-[0.2em]"
                >
                  <Radar className="w-3 h-3" />
                  <span>SONAR PULSE [G]</span>
                </button>

                <button
                  type="button"
                  onClick={toggleDetectiveVision}
                  className={`flex items-center gap-2 px-3 py-1 border text-[10px] tracking-[0.2em] transition-all ${
                    detectiveVision
                      ? "border-[#5ce1ff] bg-[#5ce1ff] text-[#04070d] font-bold"
                      : "border-white/15 text-[#8a99ad] hover:border-[#5ce1ff]/50 hover:text-white"
                  }`}
                >
                  <Compass className="w-3 h-3" />
                  <span>DETECTIVE MODE [K]</span>
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="text-[#9a9488] text-[10px]">Season:</span>
                  {FOLIAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFoliage(opt.id)}
                      title={opt.label}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm border transition-all ${
                        foliage === opt.id
                          ? "border-[#e2b857]/60 bg-[#e2b857]/10 text-[#ece5d5]"
                          : "border-transparent text-[#9a9488] hover:text-[#ece5d5]"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: opt.dot }}
                      />
                      <span className="text-[10px]">
                        {opt.label.split(" ")[0]}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={summonGuidingWind}
                  className="flex items-center gap-2 px-3 py-1 border border-[#e2b857]/30 bg-[#e2b857]/5 text-[#e2b857] hover:bg-[#e2b857]/15 transition-all text-[10px] tracking-[0.2em]"
                >
                  <Wind className="w-3 h-3" />
                  <span>Guiding Wind [G]</span>
                </button>

                <button
                  type="button"
                  onClick={toggleKurosawa}
                  className={`flex items-center gap-2 px-3 py-1 border transition-all text-[10px] tracking-[0.2em] ${
                    kurosawaMode
                      ? "border-[#ece5d5] bg-[#ece5d5] text-[#0a0b0e]"
                      : "border-white/15 text-[#9a9488] hover:border-[#e2b857]/40 hover:text-[#ece5d5]"
                  }`}
                >
                  <Film className="w-3 h-3" />
                  <span>Kurosawa [K]</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={toggleSound}
              className={`flex items-center gap-1.5 px-2.5 py-1 border transition-all text-[10px] ${
                soundEnabled
                  ? isBatman
                    ? "border-[#f5c518]/60 text-[#f5c518]"
                    : "border-[#e2b857]/60 text-[#e2b857]"
                  : "border-white/15 text-[#9a9488] hover:text-[#ece5d5]"
              }`}
              title="Toggle Synth Audio"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              <span>{soundEnabled ? "SFX ON" : "SFX"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="tsushima-container flex items-center justify-between h-20">
        <Link
          href="/"
          onClick={() => (isBatman ? playSonarPulse() : playKatanaSlash())}
          className="flex items-center gap-4 group"
        >
          {isBatman ? (
            <div className="w-12 h-11 rounded-sm border border-[#f5c518]/60 bg-[#070b14] flex items-center justify-center relative overflow-hidden group-hover:border-[#5ce1ff] transition-colors shadow-[0_0_20px_rgba(245,197,24,0.2)]">
              <svg
                viewBox="0 0 64 32"
                className="w-9 h-5 fill-[#f5c518] group-hover:fill-[#5ce1ff] transition-colors"
              >
                <path d="M32 6 L35 2 L37 7 L43 5 L58 3 L52 13 L61 18 L48 20 L42 27 L35 21 L32 29 L29 21 L22 27 L16 20 L3 18 L12 13 L6 3 L21 5 L27 7 L29 2 Z" />
              </svg>
            </div>
          ) : (
            <div className="w-11 h-11 rounded-full border border-[#e2b857]/50 bg-[#12151c] flex items-center justify-center relative overflow-hidden group-hover:border-[#c82829] transition-colors">
              <span className="font-serif text-lg text-[#e2b857] group-hover:text-[#c82829] transition-colors">
                境
              </span>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2">
              <span
                className="font-display text-sm md:text-base tracking-[0.24em] uppercase"
                style={{ color: isBatman ? "#f5c518" : "#ece5d5" }}
              >
                UDIT AWASTHI
              </span>
              <span
                className="text-[10px] tracking-[0.2em] px-1.5 py-0.5 border"
                style={{
                  color: isBatman ? "#5ce1ff" : "#c82829",
                  borderColor: isBatman
                    ? "rgba(92,225,255,0.35)"
                    : "rgba(200,40,41,0.4)",
                  background: isBatman
                    ? "rgba(92,225,255,0.08)"
                    : "rgba(200,40,41,0.1)",
                }}
              >
                {isBatman ? "WAYNETECH v9.4" : "冥人"}
              </span>
            </div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#9a9488] mt-0.5">
              {isBatman
                ? "Gotham Batcomputer · 3D Tactical Portfolio"
                : "Ghost of Tsushima · Systems Architect"}
            </p>
          </div>
        </Link>

        {/* Desktop Tabs */}
        <nav className="hidden xl:flex items-center gap-1">
          {tabs.map((tab) => {
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() =>
                  isBatman ? playSonarPulse() : playKatanaSlash()
                }
                className={`relative px-3.5 py-2.5 group transition-all flex flex-col items-center ${
                  active
                    ? isBatman
                      ? "text-[#f5c518]"
                      : "text-[#e2b857]"
                    : "text-[#9a9488] hover:text-white"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-xs tracking-[0.2em] uppercase">
                    {tab.label}
                  </span>
                  {tab.count !== undefined && (
                    <span
                      className="text-[9px] px-1.5 py-0.2 rounded-sm font-mono"
                      style={{
                        background: isBatman
                          ? "rgba(245,197,24,0.15)"
                          : "rgba(200,40,41,0.2)",
                        color: isBatman ? "#f5c518" : "#ece5d5",
                        border: isBatman
                          ? "1px solid rgba(245,197,24,0.35)"
                          : "1px solid rgba(200,40,41,0.4)",
                      }}
                    >
                      {tab.count}
                    </span>
                  )}
                </div>
                <span className="text-[9px] tracking-[0.25em] opacity-55 mt-0.5 font-mono">
                  {"kanji" in tab ? tab.kanji : `SEC-${tab.code}`}
                </span>

                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2px] transition-all duration-300 ${
                    active
                      ? isBatman
                        ? "bg-gradient-to-r from-transparent via-[#f5c518] to-transparent opacity-100"
                        : "bg-gradient-to-r from-transparent via-[#c82829] to-transparent opacity-100"
                      : "bg-white/30 opacity-0 group-hover:opacity-40"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Actions */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setRealm("axiom")}
            className="px-2.5 py-1.5 bg-white text-black text-[10px] font-bold tracking-[0.18em] uppercase"
          >
            III · AXIOM
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 border border-white/15 text-[#ece5d5]"
            aria-label="Open menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#07090f]/95 backdrop-blur-2xl">
          <div className="tsushima-container py-6 flex flex-col gap-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {tabs.map((tab) => {
                const active = isActive(tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    onClick={() => setMobileOpen(false)}
                    className={`p-3.5 border flex items-center justify-between ${
                      active
                        ? isBatman
                          ? "border-[#f5c518] bg-[#f5c518]/10 text-[#f5c518]"
                          : "border-[#e2b857] bg-[#e2b857]/10 text-[#e2b857]"
                        : "border-white/10 text-[#ece5d5]"
                    }`}
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase">
                      {tab.label}
                    </span>
                    <span className="text-xs opacity-60 font-mono">
                      {"kanji" in tab ? tab.kanji : tab.code}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
