"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "victorian" ? "Tsushima" : "Victorian";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={`Switch to ${next} theme [T]`}
      aria-label={`Current theme: ${theme}. Switch to ${next}`}
      className={
        compact
          ? "border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.18em] transition-colors"
          : "fixed bottom-5 right-5 z-[100] flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] shadow-lg backdrop-blur-md transition-colors"
      }
      style={{
        fontFamily: "var(--font-small), var(--font-body), sans-serif",
        borderColor:
          theme === "victorian"
            ? "var(--color-rule-strong, rgba(176,141,87,0.55))"
            : "rgba(226,184,87,0.45)",
        background:
          theme === "victorian"
            ? "rgba(255,248,239,0.92)"
            : "rgba(7,7,9,0.88)",
        color: theme === "victorian" ? "#1e1914" : "#ece5d5",
      }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{
          background: theme === "victorian" ? "#c4623a" : "#c82829",
        }}
      />
      {!compact ? (
        <>
          <span>{theme === "victorian" ? "Victorian" : "Tsushima"}</span>
          <span style={{ opacity: 0.5 }}>→ {next}</span>
        </>
      ) : (
        <span>{theme === "victorian" ? "Vic" : "GoT"} → {next === "Tsushima" ? "GoT" : "Vic"}</span>
      )}
    </button>
  );
}
