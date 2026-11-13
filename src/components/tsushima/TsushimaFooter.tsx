"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { allProjects } from "@/lib/projects";
import { Wind, ArrowUpRight, Code2, Globe, Mail, Shield, Flame } from "lucide-react";
import { useTsushima } from "./TsushimaContext";

export default function TsushimaFooter() {
  const { realm, setRealm, summonGuidingWind, playSonarPulse } = useTsushima();
  const isBatman = realm === "batman";

  if (realm === "axiom") {
    return (
      <footer className="bg-white text-zinc-950 border-t border-zinc-200 mt-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-20 flex flex-col md:flex-row items-start md:items-baseline justify-between gap-10">
          <div className="space-y-2">
            <div className="font-mono text-xs tracking-[0.22em] uppercase text-zinc-950 font-semibold">
              {siteConfig.name} — AXIOMATIC SPECIFICATION INDEX
            </div>
            <div className="font-mono text-xs text-zinc-500">
              {allProjects.length} Verified Systems · Zero-Widget Pure White Edition · {siteConfig.email}
            </div>
          </div>

          <div className="flex flex-wrap items-baseline gap-8 font-mono text-xs tracking-[0.16em] uppercase">
            <a
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-950 hover:text-[#ff3b00] underline underline-offset-4"
            >
              GitHub ↗
            </a>
            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-950 hover:text-[#ff3b00] underline underline-offset-4"
            >
              LinkedIn ↗
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-zinc-950 hover:text-[#ff3b00] underline underline-offset-4"
            >
              Mail ↗
            </a>
          </div>
        </div>
      </footer>
    );
  }

  if (isBatman) {
    return (
      <footer className="relative border-t border-[#f5c518]/20 bg-[#03050a] mt-20">
        <div className="tsushima-container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-10 border border-[#f5c518]/50 bg-[#070b14] flex items-center justify-center">
              <svg viewBox="0 0 64 32" className="w-8 h-4 fill-[#f5c518]">
                <path d="M32 6 L35 2 L37 7 L43 5 L58 3 L52 13 L61 18 L48 20 L42 27 L35 21 L32 29 L29 21 L22 27 L16 20 L3 18 L12 13 L6 3 L21 5 L27 7 L29 2 Z" />
              </svg>
            </div>
            <div>
              <div className="font-display text-sm tracking-[0.26em] text-[#f5c518] uppercase">
                WAYNETECH BATCOMPUTER · {siteConfig.name}
              </div>
              <div className="text-[10px] font-mono tracking-[0.22em] text-[#7a8b9e] uppercase mt-0.5">
                {allProjects.length} CLASSIFIED CASE FILES · 3D TACTICAL ENGINE
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setRealm("tsushima")}
              className="px-4 py-2 border border-[#c82829]/60 bg-[#c82829]/15 text-[#ece5d5] text-[10px] tracking-[0.22em] uppercase hover:bg-[#c82829]/30 transition-all flex items-center gap-2"
            >
              <Flame className="w-3.5 h-3.5 text-[#c82829]" />
              <span>SWITCH TO THEME I (TSUSHIMA)</span>
            </button>
            <a
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 border border-white/15 text-[#ece5d5] hover:border-[#f5c518] hover:text-[#f5c518] text-[10px] tracking-[0.2em] uppercase flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 border border-white/15 text-[#ece5d5] hover:border-[#5ce1ff] hover:text-[#5ce1ff] text-[10px] tracking-[0.2em] uppercase flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="px-3.5 py-2 border border-[#f5c518]/40 bg-[#f5c518]/10 text-[#f5c518] text-[10px] tracking-[0.2em] uppercase flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Uplink</span>
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative border-t border-[#e2b857]/18 bg-[#07080b] mt-24">
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c82829]/60 to-transparent" />

      <div className="tsushima-container py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-[#e2b857]/50 bg-[#12151c] flex items-center justify-center">
                  <span className="font-serif text-xl text-[#e2b857]">境</span>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.3em] uppercase text-[#e2b857]">
                    対馬の冥人 · Ghost of Tsushima
                  </p>
                  <h3 className="font-display text-2xl tracking-[0.18em] text-[#ece5d5] mt-1">
                    {siteConfig.name}
                  </h3>
                </div>
              </div>

              <p className="text-[#9a9488] text-base leading-relaxed max-w-md">
                An interactive open-world chronicle of {allProjects.length} engineering
                tales—spanning AI engines, low-level systems in C and Python,
                distributed architectures, and real-time web sanctuaries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={summonGuidingWind}
                className="tsushima-btn tsushima-btn-gold text-xs"
              >
                <Wind className="w-4 h-4" />
                <span>Summon Guiding Wind</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRealm("batman");
                  playSonarPulse();
                }}
                className="px-4 py-3 border border-[#f5c518]/60 bg-[#f5c518]/10 text-[#f5c518] text-xs tracking-[0.2em] uppercase flex items-center gap-2 hover:bg-[#f5c518]/20 transition-all"
              >
                <Shield className="w-4 h-4" />
                <span>Switch to Theme II · Batman 3D</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <p className="text-xs font-display tracking-[0.28em] uppercase text-[#e2b857]">
              Navigation · 道標
            </p>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
              <li>
                <Link href="/" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/map" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Island Map
                </Link>
              </li>
              <li>
                <Link href="/tales" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  All {allProjects.length} Tales
                </Link>
              </li>
              <li>
                <Link href="/mythic" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Mythic Tales
                </Link>
              </li>
              <li>
                <Link href="/techniques" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Four Stances
                </Link>
              </li>
              <li>
                <Link href="/gear" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Ghost Arsenal
                </Link>
              </li>
              <li>
                <Link href="/shrines" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Shrines & Haiku
                </Link>
              </li>
              <li>
                <Link href="/chronicles" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  Clan Chronicles
                </Link>
              </li>
              <li>
                <Link href="/council" className="text-[#9a9488] hover:text-[#ece5d5] transition-colors">
                  War Council
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-display tracking-[0.28em] uppercase text-[#e2b857]">
              Messenger Hawks · 書状
            </p>
            <p className="text-sm text-[#9a9488] leading-relaxed">
              Open to high-impact software engineering roles, systems architecture,
              and AI research collaborations.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 border border-white/10 bg-white/[0.02] hover:border-[#e2b857]/50 transition-all group"
              >
                <span className="flex items-center gap-3 text-sm text-[#ece5d5]">
                  <Code2 className="w-4 h-4 text-[#e2b857]" />
                  <span>GitHub · @{siteConfig.github.username}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9a9488] group-hover:text-[#e2b857] transition-colors" />
              </a>

              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3.5 border border-white/10 bg-white/[0.02] hover:border-[#e2b857]/50 transition-all group"
              >
                <span className="flex items-center gap-3 text-sm text-[#ece5d5]">
                  <Globe className="w-4 h-4 text-[#e2b857]" />
                  <span>LinkedIn · Udit Awasthi</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9a9488] group-hover:text-[#e2b857] transition-colors" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between p-3.5 border border-white/10 bg-white/[0.02] hover:border-[#c82829]/60 transition-all group"
              >
                <span className="flex items-center gap-3 text-sm text-[#ece5d5]">
                  <Mail className="w-4 h-4 text-[#c82829]" />
                  <span>{siteConfig.email}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#9a9488] group-hover:text-[#c82829] transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs tracking-[0.2em] uppercase text-[#9a9488]">
          <p>© {new Date().getFullYear()} {siteConfig.name} · Way of the Ghost</p>
          <p className="text-[#e2b857]/80">Honor Died on the Beach · 誉れは浜で死んだ</p>
        </div>
      </div>
    </footer>
  );
}
