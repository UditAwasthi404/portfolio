"use client";

import React from "react";
import { REALM_ORDER, useTsushima, type PortfolioRealm } from "@/components/tsushima/TsushimaContext";

const REALM_META: Record<PortfolioRealm, { label: string; dot: string }> = {
  axiom: { label: "Axiom", dot: "#ff3b00" },
  tsushima: { label: "Tsushima", dot: "#c82829" },
  batman: { label: "Batman", dot: "#f5c518" },
};

export default function ThemeToggle() {
  const { realm, toggleRealm, playKatanaSlash, playSonarPulse } = useTsushima();

  const next = REALM_ORDER[(REALM_ORDER.indexOf(realm) + 1) % REALM_ORDER.length];
  const isLight = realm === "axiom";

  return (
    <button
      type="button"
      onClick={() => {
        toggleRealm();
        if (next === "batman") playSonarPulse();
        else playKatanaSlash();
      }}
      title={`Switch to ${REALM_META[next].label} theme [T]`}
      aria-label={`Current theme: ${REALM_META[realm].label}. Switch to ${REALM_META[next].label}`}
      className={`fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 rounded-full border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] shadow-lg backdrop-blur-md transition-colors ${
        isLight
          ? "border-zinc-300 bg-white/90 text-zinc-900 hover:border-zinc-900"
          : "border-white/20 bg-black/75 text-[#ece5d5] hover:border-white/50"
      }`}
    >
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: REALM_META[realm].dot }}
      />
      <span>{REALM_META[realm].label}</span>
      <span className="opacity-50">→ {REALM_META[next].label}</span>
    </button>
  );
}
