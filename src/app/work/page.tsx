import type { Metadata } from "next";
import { allProjects } from "@/lib/projects";
import PageHeader from "@/components/site/PageHeader";
import ProjectGrid from "@/components/work/ProjectGrid";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects by Udit Awasthi — agents, systems, mobile, and ML.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        index="02 — Work"
        title="Projects"
        lead="Flagship first, then the rest. Filter by the kind of problem, not by buzzwords."
      />
      <div className="container pb-20 [&_.grid]:items-stretch">
        <ProjectGrid projects={allProjects} />
      </div>
    </>
  );
}
