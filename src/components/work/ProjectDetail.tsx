import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/lib/projects";
import FadeIn from "@/components/site/FadeIn";

export default function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: PortfolioProject;
  prev: PortfolioProject;
  next: PortfolioProject;
}) {
  return (
    <article className="container py-16 md:py-20">
      <FadeIn>
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--color-muted)]"
        >
          <ArrowLeft size={14} />
          All work
        </Link>
        <p className="eyebrow">
          {project.flagship ? "Flagship project" : project.year} · {project.status}
        </p>
        <h1 className="page-title">{project.title}</h1>
        <p className="lead mt-4">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.githubUrl ? (
            <a
              className="btn btn-primary"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={14} />
            </a>
          ) : null}
          <Link className="btn" href="/contact">
            Ask about this
          </Link>
        </div>
      </FadeIn>

      <FadeIn className="mt-10">
        <div className="card p-6 md:p-8">
          <p className="text-[0.98rem] leading-7 text-[var(--color-muted)]">
            {project.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      </FadeIn>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Mission", project.mission],
          ["Problem", project.problem],
          ["Approach", project.solution],
        ].map(([label, copy]) => (
          <FadeIn key={label}>
            <section className="card h-full p-5">
              <p className="eyebrow">{label}</p>
              <p className="text-sm leading-6 text-[var(--color-muted)]">{copy}</p>
            </section>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-8">
        <section className="card p-6">
          <p className="eyebrow">Architecture</p>
          <p className="text-sm leading-7 text-[var(--color-muted)]">
            {project.architecture}
          </p>
        </section>
      </FadeIn>

      <FadeIn className="mt-8">
        <section>
          <p className="eyebrow">Highlights</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {project.highlights.map((item) => (
              <li key={item} className="card p-4 text-sm leading-6 text-[var(--color-muted)]">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </FadeIn>

      <nav className="mt-10 grid gap-3 border-t border-[var(--color-hairline)] pt-8 md:grid-cols-2">
        <Link href={`/work/${prev.slug}`} className="card p-5">
          <p className="eyebrow">Previous</p>
          <p className="flex items-center gap-2 text-[var(--color-text)]">
            <ArrowLeft size={14} />
            {prev.title}
          </p>
        </Link>
        <Link href={`/work/${next.slug}`} className="card p-5 text-right">
          <p className="eyebrow">Next</p>
          <p className="flex items-center justify-end gap-2 text-[var(--color-text)]">
            {next.title}
            <ArrowRight size={14} />
          </p>
        </Link>
      </nav>
    </article>
  );
}
