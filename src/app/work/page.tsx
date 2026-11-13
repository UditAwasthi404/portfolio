"use client";

import ThemeGate from "@/components/theme/ThemeGate";
import FolioIndex from "@/components/victorian/FolioIndex";
import TalesJournalView from "@/components/tsushima/TalesJournalView";

export default function WorkPage() {
  return (
    <ThemeGate victorian={<FolioIndex />} tsushima={<TalesJournalView />} />
  );
}
