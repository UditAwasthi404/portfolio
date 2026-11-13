"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import MagnumOpusView from "@/components/victorian/MagnumOpusView";
import TsushimaMythicView from "@/components/tsushima/TsushimaMythicView";

export default function MythicPage() {
  return (
    <ThemeGate
      victorian={<MagnumOpusView />}
      tsushima={<TsushimaMythicView />}
    />
  );
}
