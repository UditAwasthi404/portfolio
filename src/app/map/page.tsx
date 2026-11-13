"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import AtlasView from "@/components/victorian/AtlasView";
import TsushimaMapView from "@/components/tsushima/TsushimaMapView";

export default function MapPage() {
  return (
    <ThemeGate victorian={<AtlasView />} tsushima={<TsushimaMapView />} />
  );
}
