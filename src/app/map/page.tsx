import type { Metadata } from "next";
import Link from "next/link";
import { allProjects, categoryLabels } from "@/lib/projects";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Map",
  description: "Projects grouped by the kind of system they are.",
};

export default function MapPage() {
  const groups = allProjects.reduce<Record<string, typeof allProjects>>(
    (acc, project) => {
      const key = project.category;
      acc[key] = acc[key] ? [...acc[key], project] : [project];
      return acc;
    },
    {}
  );

  return (
    <>
      <PageHeader
        index="03 — Map"
        title="Work by area"
        lead="A quieter index of the same projects, grouped by the problem they sit in."
      />
      <div className="container grid gap-4 pb-20 md:grid-cols-2">
        {Object.entries(groups).map(([category, projects]) => (
          <section key={category} className="card p-5">
            <p className="eyebrow">{categoryLabels[category] ?? category}</p>
            <ul className="space-y-3">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="block">
                    <span className="text-sm text-[var(--color-text)]">
                      {project.title}
                    </span>
                    <span className="mt-1 block text-sm text-[var(--color-muted)]">
                      {project.tagline}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
