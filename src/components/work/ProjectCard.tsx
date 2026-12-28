import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/lib/projects";

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`card flex h-full flex-col p-5 ${featured ? "md:p-7" : ""}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">
            {project.flagship ? "Flagship" : project.year}
          </p>
          <h3 className="text-lg tracking-tight text-[var(--color-text)]">
            {project.title}
          </h3>
        </div>
        <ArrowUpRight size={16} className="mt-1 text-[var(--color-faint)]" />
      </div>
      <p className="text-sm leading-6 text-[var(--color-muted)]">{project.tagline}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {project.stack.slice(0, 4).map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
    </Link>
  );
}
