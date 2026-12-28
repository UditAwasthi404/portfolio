import type { Metadata } from "next";
import { getFeaturedProjects } from "@/lib/projects";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/work/ProjectCard";
import FadeIn from "@/components/site/FadeIn";

export const metadata: Metadata = {
  title: "Featured",
  description: "Flagship and selected projects by Udit Awasthi.",
};

export default function MythicPage() {
  const projects = getFeaturedProjects();

  return (
    <>
      <PageHeader
        index="02 — Featured"
        title="The work I would show first"
        lead="DeadLettersBot leads. The rest are systems, products, and experiments I can talk through in detail."
      />
      <div className="container grid gap-4 pb-20 md:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn
            key={project.slug}
            className={project.flagship ? "md:col-span-2" : undefined}
            delay={index * 0.03}
          >
            <ProjectCard project={project} featured={project.flagship} />
          </FadeIn>
        ))}
      </div>
    </>
  );
}
