"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wind, Volume2, VolumeX, Film, Menu, X } from "lucide-react";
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

const FOLIAGE_OPTIONS: { id: SeasonFoliage; label: string; dot: string }[] = [
  { id: "autumn", label: "Momiji Crimson", dot: "#c82829" },
  { id: "ginkgo", label: "Golden Forest", dot: "#e2b857" },
  { id: "sakura", label: "Omi Sakura", dot: "#f4b8c8" },
  { id: "ash", label: "Yarikawa Ash", dot: "#9e988e" },
];

export default function TsushimaNavbar() {
  const pathname = usePathname();
  const {
    kurosawaMode,
    toggleKurosawa,
    soundEnabled,
    toggleSound,
    foliage,
    setFoliage,
    summonGuidingWind,
    playKatanaSlash,
  } = useTsushima();

  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/tales" && pathname.startsWith("/work")) return true;
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-xl transition-colors duration-300"
      style={{
        background: "rgba(10, 11, 14, 0.86)",
        borderBottom: "1px solid rgba(226, 184, 87, 0.16)",
      }}
    >
      <div
        className="hidden lg:block"
        style={{
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
          background: "rgba(6, 7, 10, 0.9)",
        }}
      >
        <div className="tsushima-container flex items-center justify-between py-2.5 text-[11px] tracking-[0.22em] uppercase">
          <div className="flex items-center gap-3 text-[#9a9488]">
            <span className="text-[10px] tracking-[0.28em]">
              WAY OF THE GHOST · 対馬録
            </span>
          </div>

          <div className="flex items-center gap-4">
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
                  <span className="text-[10px]">{opt.label.split(" ")[0]}</span>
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

            <button
              type="button"
              onClick={toggleSound}
              className={`flex items-center gap-1.5 px-2.5 py-1 border transition-all text-[10px] ${
                soundEnabled
                  ? "border-[#e2b857]/60 text-[#e2b857]"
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

      <div className="tsushima-container flex items-center justify-between h-20">
        <Link
          href="/"
          onClick={() => playKatanaSlash()}
          className="flex items-center gap-4 group"
        >
          <div className="w-11 h-11 rounded-full border border-[#e2b857]/50 bg-[#12151c] flex items-center justify-center relative overflow-hidden group-hover:border-[#c82829] transition-colors">
            <span className="font-serif text-lg text-[#e2b857] group-hover:text-[#c82829] transition-colors">
              境
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm md:text-base tracking-[0.24em] uppercase text-[#ece5d5]">
                UDIT AWASTHI
              </span>
              <span
                className="text-[10px] tracking-[0.2em] px-1.5 py-0.5 border"
                style={{
                  color: "#c82829",
                  borderColor: "rgba(200,40,41,0.4)",
                  background: "rgba(200,40,41,0.1)",
                }}
              >
                冥人
              </span>
            </div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#9a9488] mt-0.5">
              Ghost of Tsushima · Systems Architect
            </p>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {TSUSHIMA_TABS.map((tab) => {
            const active = isActive(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                onClick={() => playKatanaSlash()}
                className={`relative px-3.5 py-2.5 group transition-all flex flex-col items-center ${
                  active
                    ? "text-[#e2b857]"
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
                        background: "rgba(200,40,41,0.2)",
                        color: "#ece5d5",
                        border: "1px solid rgba(200,40,41,0.4)",
                      }}
                    >
                      {tab.count}
                    </span>
                  )}
                </div>
                <span className="text-[9px] tracking-[0.25em] opacity-55 mt-0.5 font-mono">
                  {tab.kanji}
                </span>

                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2px] transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-transparent via-[#c82829] to-transparent opacity-100"
                      : "bg-white/30 opacity-0 group-hover:opacity-40"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex xl:hidden items-center gap-2">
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

      {mobileOpen && (
        <div className="xl:hidden border-t border-white/10 bg-[#07090f]/95 backdrop-blur-2xl">
          <div className="tsushima-container py-6 flex flex-col gap-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {TSUSHIMA_TABS.map((tab) => {
                const active = isActive(tab.href);
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    onClick={() => setMobileOpen(false)}
                    className={`p-3.5 border flex items-center justify-between ${
                      active
                        ? "border-[#e2b857] bg-[#e2b857]/10 text-[#e2b857]"
                        : "border-white/10 text-[#ece5d5]"
                    }`}
                  >
                    <span className="font-display text-xs tracking-[0.2em] uppercase">
                      {tab.label}
                    </span>
                    <span className="text-xs opacity-60 font-mono">
                      {tab.kanji}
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
