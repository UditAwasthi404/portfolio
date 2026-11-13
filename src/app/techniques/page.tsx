"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import DisciplinesView from "@/components/victorian/DisciplinesView";
import TsushimaTechniquesView from "@/components/tsushima/TsushimaTechniquesView";

export default function TechniquesPage() {
  return (
    <ThemeGate
      victorian={<DisciplinesView />}
      tsushima={<TsushimaTechniquesView />}
    />
  );
}
