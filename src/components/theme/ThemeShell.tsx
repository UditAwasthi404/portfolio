"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";
import ThemeToggle from "./ThemeToggle";
import { VictorianProvider } from "@/components/victorian/VictorianProvider";
import VictorianNav from "@/components/victorian/VictorianNav";
import VictorianFooter from "@/components/victorian/VictorianFooter";
import { TsushimaProvider } from "@/components/tsushima/TsushimaContext";
import GuidingWindCanvas from "@/components/tsushima/GuidingWindCanvas";
import TsushimaNavbar from "@/components/tsushima/TsushimaNavbar";
import TsushimaFooter from "@/components/tsushima/TsushimaFooter";

export default function ThemeShell({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();

  if (theme === "tsushima") {
    return (
      <TsushimaProvider>
        <GuidingWindCanvas />
        <div className="kurosawa-film-grain" aria-hidden="true" />
        <TsushimaNavbar />
        <main className="got-main">{children}</main>
        <TsushimaFooter />
        <ThemeToggle />
      </TsushimaProvider>
    );
  }

  return (
    <VictorianProvider>
      <div className="victorian-wash" aria-hidden="true" />
      <div className="victorian-grain" aria-hidden="true" />
      <div className="victorian-vignette" aria-hidden="true" />
      <VictorianNav />
      <main className="vic-main">{children}</main>
      <VictorianFooter />
      <ThemeToggle />
    </VictorianProvider>
  );
}
