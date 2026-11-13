"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import CorrespondenceView from "@/components/victorian/CorrespondenceView";
import WarCouncilView from "@/components/tsushima/WarCouncilView";

export default function ContactPage() {
  return (
    <ThemeGate
      victorian={<CorrespondenceView />}
      tsushima={<WarCouncilView />}
    />
  );
}
