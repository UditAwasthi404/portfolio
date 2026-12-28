import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { getFeaturedProjects, getFlagshipProject } from "@/lib/projects";
import { skillGroups } from "@/lib/content";
import CopyEmail from "@/components/site/CopyEmail";
import FadeIn from "@/components/site/FadeIn";
import ProjectCard from "@/components/work/ProjectCard";

export default function HomeView() {
  const flagship = getFlagshipProject();
  const featured = getFeaturedProjects().filter((project) => !project.flagship);

  return (
    <>
      <section className="container pb-16 pt-16 md:pb-24 md:pt-24">
        <FadeIn>
          <p className="eyebrow">01 — Now</p>
          <h1 className="display max-w-3xl">{siteConfig.name}</h1>
          <p className="mt-6 max-w-2xl text-xl tracking-tight text-[var(--color-text)] md:text-2xl">
            {siteConfig.headline}
          </p>
          <p className="lead mt-5">{siteConfig.summary}</p>
          <p className="mt-4 text-sm text-[var(--color-muted)]">
            {siteConfig.availability}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/work" className="btn btn-primary">
              View work
            </Link>
            <a className="btn" href={`mailto:${siteConfig.email}`}>
              Email me
            </a>
            <CopyEmail />
            <a
              className="btn"
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </FadeIn>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <p className="eyebrow">02 — Flagship</p>
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="page-title text-[2rem]">DeadLettersBot</h2>
              <Link href="/mythic" className="text-sm text-[var(--color-muted)]">
                Featured work
              </Link>
            </div>
          </FadeIn>
          <FadeIn>
            <Link href={`/work/${flagship.slug}`} className="card block p-6 md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm text-[var(--color-muted)]">
                    AgentOS runtime · {flagship.year}
                  </p>
                  <p className="mt-3 text-lg leading-8 text-[var(--color-text)]">
                    {flagship.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {flagship.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {flagship.stack.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="btn">
                  Open project
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <p className="eyebrow">03 — Selected work</p>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="page-title text-[2rem]">Things I actually shipped</h2>
              <Link href="/work" className="shrink-0 text-sm text-[var(--color-muted)]">
                All projects
              </Link>
            </div>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((project, index) => (
              <FadeIn key={project.slug} delay={index * 0.04} className="h-full">
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <p className="eyebrow">04 — Stack</p>
            <h2 className="page-title mb-8 text-[2rem]">What I build with</h2>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.slice(0, 6).map((group) => (
              <FadeIn key={group.name}>
                <div className="card p-5">
                  <p className="mb-3 text-sm text-[var(--color-text)]">{group.name}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.slice(0, 6).map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <FadeIn>
            <p className="eyebrow">05 — About</p>
            <h2 className="page-title text-[2rem]">Student, builder, still shipping.</h2>
            <p className="lead mt-4">
              I like the unglamorous parts: protocols, queues, auth, dashboards,
              and the last 10% that makes a demo feel like a product. If you want
              someone who can move between UI, APIs, and models, say hello.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/about" className="btn">
                More about me
              </Link>
              <a
                className="btn"
                href={siteConfig.githubWorld.url}
                target="_blank"
                rel="noreferrer"
              >
                3D GitHub World
              </a>
            </div>
          </FadeIn>
          <FadeIn>
            <div className="card p-6">
              <p className="eyebrow">Contact</p>
              <p className="text-lg tracking-tight">{siteConfig.email}</p>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                Internships, junior roles, or a project that needs another pair of
                hands.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <CopyEmail />
                <Link href="/contact" className="btn btn-primary">
                  Write a note
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
