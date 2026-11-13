"use client";

import ThemeGate from "./ThemeGate";
import FolioDetail from "@/components/victorian/FolioDetail";
import TaleScrollDetail from "@/components/tsushima/TaleScrollDetail";
import type { EnrichedProject } from "@/lib/projects";

export default function FolioDetailGate({
  project,
  prev,
  next,
}: {
  project: EnrichedProject;
  prev: EnrichedProject;
  next: EnrichedProject;
}) {
  return (
    <ThemeGate
      victorian={<FolioDetail project={project} prev={prev} next={next} />}
      tsushima={<TaleScrollDetail project={project} prev={prev} next={next} />}
    />
  );
}
