"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import CabinetView from "@/components/victorian/CabinetView";
import TsushimaGearView from "@/components/tsushima/TsushimaGearView";

export default function GearPage() {
  return (
    <ThemeGate victorian={<CabinetView />} tsushima={<TsushimaGearView />} />
  );
}
