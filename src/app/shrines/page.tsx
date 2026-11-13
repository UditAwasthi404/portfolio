"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import ObservatoryView from "@/components/victorian/ObservatoryView";
import TsushimaShrinesView from "@/components/tsushima/TsushimaShrinesView";

export default function ShrinesPage() {
  return (
    <ThemeGate
      victorian={<ObservatoryView />}
      tsushima={<TsushimaShrinesView />}
    />
  );
}
