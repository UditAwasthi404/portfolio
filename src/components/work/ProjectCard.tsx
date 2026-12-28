import Link from "next/link";
import type { PortfolioProject } from "@/lib/projects";
import ProjectVisual, { getProjectTheme } from "./ProjectVisual";

export default function ProjectCard({
  project,
  featured = false,
  index,
}: {
  project: PortfolioProject;
  featured?: boolean;
  index?: number;
}) {
  const theme = getProjectTheme(project.slug);

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group flex h-full flex-col border-b border-[var(--color-hairline)] pb-6 transition-colors hover:border-[var(--color-blueprint)] ${
        featured ? "pb-8" : ""
      }`}
    >
      <ProjectVisual project={project} size="card" index={index} />

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-normal tracking-[-0.02em] text-[var(--color-text)] transition-colors group-hover:text-[var(--color-blueprint)]">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-[0.66rem] text-[var(--color-faint)]">
            {project.year}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--color-muted)]">
          {project.tagline}
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 font-mono text-[0.66rem] uppercase tracking-[0.06em] text-[var(--color-faint)]">
          <span className="truncate">{project.stack.slice(0, 3).join(" / ")}</span>
          <span
            className="shrink-0 underline decoration-transparent underline-offset-4 transition-all group-hover:decoration-current"
            style={{ color: theme.accent }}
          >
            Inspect
          </span>
        </div>
      </div>
    </Link>
  );
}
