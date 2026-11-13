"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import AnnalsView from "@/components/victorian/AnnalsView";
import ChroniclesLoreView from "@/components/tsushima/ChroniclesLoreView";

export default function ChroniclesPage() {
  return (
    <ThemeGate victorian={<AnnalsView />} tsushima={<ChroniclesLoreView />} />
  );
}
