import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { allProjects, getFeaturedProjects, getFlagshipProject } from "@/lib/projects";
import { skillGroups } from "@/lib/content";
import CopyEmail from "@/components/site/CopyEmail";
import FadeIn from "@/components/site/FadeIn";
import ProjectCard from "@/components/work/ProjectCard";
import ProjectVisual, { getProjectTheme } from "@/components/work/ProjectVisual";
import InteractivePondCanvas from "./InteractivePondCanvas";
import ShowreelShowcase from "./ShowreelShowcase";
import BezierSpecimen from "./BezierSpecimen";

export default function HomeView() {
  const flagship = getFlagshipProject();
  const flagshipTheme = getProjectTheme(flagship.slug);
  const featuredAll = getFeaturedProjects();
  const showreelProjects = featuredAll.slice(0, 6);
  const featuredGrid = featuredAll.filter((project) => !project.flagship);

  const facts = [
    { value: String(allProjects.length), label: "Documented builds" },
    { value: "AI & Systems", label: "Core discipline" },
    { value: siteConfig.education.cgpa, label: "CGPA · PSIT Kanpur" },
    { value: siteConfig.education.expected, label: "B.Tech CS" },
  ];

  return (
    <>
      {/* 01 — Editorial Hero + Bao To-inspired Interactive Pond Plate */}
      <section className="container pb-16 pt-12 md:pb-20 md:pt-16">
        <FadeIn y={12}>
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--color-hairline)] pb-4 font-mono text-[0.68rem] tracking-[0.11em] uppercase text-[var(--color-faint)]">
            <span>
              <span className="text-[var(--color-blueprint)]">Manual 02</span> —{" "}
              {siteConfig.role}
            </span>
            <span>Kanpur, IN · 26.4499° N, 80.3319° E</span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <h1 className="display">{siteConfig.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-muted)] md:text-xl">
                {siteConfig.headline}
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-end lg:text-right">
              <p className="max-w-sm text-sm leading-6 text-[var(--color-muted)]">
                {siteConfig.summary}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/work" className="btn btn-primary">
                  Browse plates
                </Link>
                <a className="editorial-link" href={`mailto:${siteConfig.email}`}>
                  Email
                </a>
                <CopyEmail />
                <a
                  className="editorial-link"
                  href={siteConfig.github.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Living Interactive Pond Canvas */}
        <FadeIn delay={0.08} className="mt-10">
          <InteractivePondCanvas />
        </FadeIn>

        {/* Technical Metadata Strip */}
        <FadeIn delay={0.12} className="mt-8 border-b border-[var(--color-hairline)] pb-7">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p className="font-mono text-lg font-medium tracking-tight text-[var(--color-blueprint)]">
                  {fact.value}
                </p>
                <p className="mt-1 font-mono text-[0.65rem] tracking-[0.08em] uppercase text-[var(--color-faint)]">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 02 — Interactive Technical Plate Index / Reel */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="fig-label mb-2">Section 01 — Plate Index</p>
                <h2 className="page-title">Selected drawings &amp; builds</h2>
              </div>
              <p className="max-w-xs text-sm text-[var(--color-muted)]">
                A cycling index of featured systems. Use arrow keys or pick any plate
                below.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.05}>
            <ShowreelShowcase projects={showreelProjects} />
          </FadeIn>
        </div>
      </section>

      {/* 03 — Flagship Monograph */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="fig-label mb-2">Section 02 — Flagship</p>
                <h2 className="page-title">{flagship.title}</h2>
              </div>
              <Link href="/mythic" className="editorial-link text-sm">
                Featured archive
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <Link
              href={`/work/${flagship.slug}`}
              className="group grid items-center gap-8 border-t border-b border-[var(--color-hairline-strong)] py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12"
            >
              <div>
                <p className="fig-label mb-3" style={{ color: flagshipTheme.accent }}>
                  AgentOS Runtime · {flagship.year}
                </p>
                <p className="font-serif text-2xl leading-snug tracking-[-0.02em] text-[var(--color-text)] md:text-[1.75rem]">
                  {flagship.tagline}
                </p>
                <p className="mt-4 text-[0.95rem] leading-7 text-[var(--color-muted)]">
                  {flagship.description}
                </p>
                <p className="mt-5 font-mono text-xs text-[var(--color-faint)]">
                  {flagship.stack.join(" / ")}
                </p>
                <div className="mt-7">
                  <span className="btn btn-primary">Read monograph</span>
                </div>
              </div>

              <ProjectVisual project={flagship} size="hero" index={0} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 04 — Selected Work Grid */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="fig-label mb-2">Section 03 — Works</p>
                <h2 className="page-title">Things I built and shipped</h2>
              </div>
              <Link href="/work" className="editorial-link shrink-0 text-sm">
                All {allProjects.length} projects
              </Link>
            </div>
          </FadeIn>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {featuredGrid.map((project, index) => (
              <FadeIn key={project.slug} delay={(index % 2) * 0.05} className="h-full">
                <ProjectCard project={project} index={index + 1} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Technical Stack Ledger + Interactive Bézier Specimen */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="fig-label mb-2">Section 04 — Instruments</p>
                <h2 className="page-title">Tools, languages &amp; craft</h2>
              </div>
              <Link href="/techniques" className="editorial-link text-sm">
                Full inventory
              </Link>
            </div>
          </FadeIn>

          <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="border-t border-[var(--color-hairline-strong)]">
              {skillGroups.slice(0, 6).map((group) => (
                <FadeIn key={group.name}>
                  <div className="grid gap-2 border-b border-[var(--color-hairline)] py-4 md:grid-cols-[0.32fr_0.68fr] md:items-baseline">
                    <p className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--color-blueprint)]">
                      {group.name}
                    </p>
                    <p className="text-sm leading-7 text-[var(--color-muted)]">
                      {group.items.join(", ")}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.08}>
              <BezierSpecimen />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 06 — Colophon / About & Contact */}
      <section className="section">
        <div className="container grid gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <FadeIn>
            <p className="fig-label mb-2">Section 05 — Notes</p>
            <h2 className="page-title">Student, builder, still drafting.</h2>
            <p className="lead mt-4">
              I like software that explains itself and lasts: clean protocols,
              predictable queues, resilient auth, thoughtful interfaces, and the last
              10% that makes a tool feel built by a person rather than stamped out.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link href="/about" className="editorial-link">
                Background &amp; timeline
              </Link>
              <a
                className="editorial-link"
                href={siteConfig.githubWorld.url}
                target="_blank"
                rel="noreferrer"
              >
                3D GitHub World
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.06}>
            <div className="plate-frame bg-[var(--color-surface)] p-6 md:p-7">
              <p className="fig-label mb-3">Correspondence</p>
              <p className="font-serif text-2xl tracking-[-0.02em] text-[var(--color-text)]">
                {siteConfig.email}
              </p>
              <p className="mt-2.5 text-sm leading-6 text-[var(--color-muted)]">
                Open to paid internships, remote junior engineering roles, and
                interesting collaborations.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="btn btn-primary">
                  Write a note
                </Link>
                <CopyEmail />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
