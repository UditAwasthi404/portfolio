"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { allProjects } from "@/lib/projects";
import { Wind, ArrowUpRight, Code2, Globe, Mail } from "lucide-react";
import { useTsushima } from "./TsushimaContext";

export default function TsushimaFooter() {
  const { summonGuidingWind } = useTsushima();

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
                An interactive open-world chronicle of {allProjects.length}{" "}
                engineering tales—spanning AI engines, low-level systems,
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
              Open to high-impact software engineering roles, systems
              architecture, and AI research collaborations.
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
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · Way of the Ghost
          </p>
          <p className="text-[#e2b857]/80">
            Honor Died on the Beach · 誉れは浜で死んだ
          </p>
        </div>
      </div>
    </footer>
  );
}
