import Link from "next/link";
import type { PortfolioProject } from "@/lib/projects";
import FadeIn from "@/components/site/FadeIn";
import ProjectVisual, { getProjectTheme } from "./ProjectVisual";

export default function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: PortfolioProject;
  prev: PortfolioProject;
  next: PortfolioProject;
}) {
  const theme = getProjectTheme(project.slug);

  return (
    <article className="container py-14 md:py-20">
      <FadeIn>
        <Link href="/work" className="editorial-link mb-10 inline-flex font-mono text-xs uppercase tracking-[0.08em]">
          Back to index
        </Link>

        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="fig-label mb-3" style={{ color: theme.accent }}>
              {project.flagship ? "Flagship Monograph" : theme.label} · {project.year} ·{" "}
              {project.status}
            </p>
            <h1 className="page-title">{project.title}</h1>
            <p className="lead mt-4">{project.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              {project.githubUrl ? (
                <a
                  className="btn btn-primary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source on GitHub
                </a>
              ) : null}
              <Link className="editorial-link" href="/contact">
                Discuss this build
              </Link>
            </div>
          </div>

          <ProjectVisual project={project} size="hero" />
        </div>
      </FadeIn>

      <FadeIn className="mt-14 border-t border-[var(--color-hairline-strong)] pt-10">
        <div className="grid gap-6 md:grid-cols-[0.28fr_0.72fr]">
          <p className="fig-label">01 — Overview</p>
          <div>
            <p className="text-[1.02rem] leading-8 text-[var(--color-text)]">
              {project.description}
            </p>
            <p className="mt-5 font-mono text-xs text-[var(--color-faint)]">
              Stack: {project.stack.join(" / ")}
            </p>
          </div>
        </div>
      </FadeIn>

      <div className="mt-12 grid gap-8 border-t border-[var(--color-hairline)] pt-10 md:grid-cols-3">
        {[
          ["02 — Mission", project.mission],
          ["03 — Problem", project.problem],
          ["04 — Approach", project.solution],
        ].map(([label, copy]) => (
          <FadeIn key={label}>
            <section>
              <p className="fig-label mb-3">{label}</p>
              <p className="text-sm leading-7 text-[var(--color-muted)]">{copy}</p>
            </section>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 border-t border-[var(--color-hairline)] pt-10">
        <div className="grid gap-6 md:grid-cols-[0.28fr_0.72fr]">
          <p className="fig-label">05 — Architecture</p>
          <p className="text-sm leading-7 text-[var(--color-muted)] md:text-[0.98rem]">
            {project.architecture}
          </p>
        </div>
      </FadeIn>

      <FadeIn className="mt-12 border-t border-[var(--color-hairline)] pt-10">
        <div className="grid gap-6 md:grid-cols-[0.28fr_0.72fr]">
          <p className="fig-label">06 — Notes &amp; Highlights</p>
          <ul className="space-y-3 text-sm leading-7 text-[var(--color-muted)]">
            {project.highlights.map((item, idx) => (
              <li
                key={item}
                className="flex gap-4 border-b border-[var(--color-hairline)] pb-3 last:border-b-0"
              >
                <span className="shrink-0 font-mono text-xs text-[var(--color-blueprint)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      <nav className="mt-14 grid gap-6 border-t border-[var(--color-hairline-strong)] pt-8 md:grid-cols-2">
        <Link href={`/work/${prev.slug}`} className="group block py-2">
          <p className="eyebrow mb-1">Previous plate</p>
          <p className="font-serif text-2xl text-[var(--color-text)] transition-colors group-hover:text-[var(--color-blueprint)]">
            {prev.title}
          </p>
        </Link>
        <Link href={`/work/${next.slug}`} className="group block py-2 md:text-right">
          <p className="eyebrow mb-1">Next plate</p>
          <p className="font-serif text-2xl text-[var(--color-text)] transition-colors group-hover:text-[var(--color-blueprint)]">
            {next.title}
          </p>
        </Link>
      </nav>
    </article>
  );
}
