"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import FrontispieceHome from "@/components/victorian/FrontispieceHome";
import TsushimaHomeView from "@/components/tsushima/TsushimaHomeView";

export default function HomePage() {
  return (
    <ThemeGate
      victorian={<FrontispieceHome />}
      tsushima={<TsushimaHomeView />}
    />
  );
}
