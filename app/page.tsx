import type { ReactNode } from "react";
import { Experience } from "@/components/experience";
import { HeroStage } from "@/components/hero-stage";
import { SiteHeader } from "@/components/site-header";
import {
  allProjects,
  contactLinks,
  education,
  name,
  role,
  skillGroups,
  summary,
  type Project,
} from "@/lib/content";

const total = String(allProjects.length).padStart(2, "0");

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

function WorkItem({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <li>
      <article
        data-animate
        data-tilt
        className="work-item border-t border-line py-16 md:py-24"
      >
        <div className="flex items-baseline justify-between text-[0.72rem] uppercase tracking-[0.16em] text-dim">
          <span>Project</span>
          <span>
            <span className="text-fg">{number}</span>
            {" / "}
            {total}
          </span>
        </div>
        <h3 className="mt-5">
          {project.href ? (
            <ExternalLink href={project.href} className="work-name pixel text-3xl md:text-5xl">
              {project.name}
            </ExternalLink>
          ) : (
            <span className="work-name pixel text-3xl md:text-5xl">{project.name}</span>
          )}
        </h3>
        <p className="mt-4 max-w-xl text-sm uppercase tracking-[0.08em] text-ice">
          {project.subtitle}
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(12rem,0.7fr)] md:gap-12">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-dim">Info</p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {project.description}
            </p>
          </div>
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.16em] text-dim">Stack</p>
            <ul className="mt-3 flex flex-col gap-1 text-sm text-fg">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {project.href && project.repoLabel ? (
              <p className="mt-5">
                <ExternalLink
                  href={project.href}
                  className="inline-flex max-w-full gap-2 text-xs uppercase tracking-[0.12em] text-muted hover:text-ice"
                >
                  <span aria-hidden="true">{">"}</span>
                  <span className="min-w-0 wrap-break-word">{project.repoLabel}</span>
                </ExternalLink>
              </p>
            ) : null}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function Home() {
  const profiles = contactLinks.filter((link) => link.label !== "Email");
  const email = contactLinks.find((link) => link.label === "Email");

  return (
    <Experience>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" tabIndex={-1} className="outline-none">
        <section
            id="top"
            aria-labelledby="intro-heading"
            className="relative flex min-h-[100svh] items-end overflow-hidden px-5 pt-28 pb-16 md:items-center md:px-10 md:pb-20"
          >
            <HeroStage />
            <div className="relative z-10 grid w-full items-end gap-12 md:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] md:items-center md:gap-16">
              <div className="hero-copy">
                <h1 id="intro-heading" className="pixel text-[clamp(2.1rem,6vw,4.4rem)]">
                  {name}
                </h1>
                <p className="mt-5 max-w-md text-sm uppercase tracking-[0.12em] text-muted">
                  {role}
                </p>
              </div>
              <p className="hero-copy hero-copy-delay max-w-[18rem] text-lg leading-snug uppercase md:justify-self-end md:text-right">
                {summary}
              </p>
            </div>
          </section>

        <section id="work" aria-labelledby="work-heading" className="px-5 pb-8 md:px-10">
          <h2 id="work-heading" className="pixel text-sm tracking-[0.14em] text-muted">
            Selected work
          </h2>
          <ol className="mt-8">
            {allProjects.map((project, index) => (
              <WorkItem key={project.name} project={project} index={index} />
            ))}
          </ol>
        </section>

        <section
          id="about"
          aria-labelledby="about-heading"
          className="px-5 py-24 text-center md:px-10 md:py-32"
        >
          <h2 id="about-heading" className="pixel text-[clamp(2rem,5vw,3.4rem)]">
            About
          </h2>
          <div
            data-animate
            className="mx-auto mt-10 flex max-w-xl flex-col gap-5 text-base leading-relaxed text-muted"
          >
            <p>{role}</p>
            <p className="text-fg">{summary}</p>
          </div>

          <div data-animate className="mx-auto mt-24 max-w-xl">
            <h3 className="pixel text-2xl md:text-3xl">Education</h3>
            <div className="mt-6 flex flex-col gap-2 text-sm leading-relaxed text-muted md:text-base">
              <p className="text-fg">{education.degree}</p>
              <p>{education.school}</p>
              <p>CGPA {education.cgpa}</p>
              <p>Expected {education.expected}</p>
              <p>{education.status}</p>
            </div>
          </div>

          <div className="mx-auto mt-24 flex max-w-xl flex-col gap-16">
            {skillGroups.map((group) => (
              <div key={group.name} data-animate>
                <h3 className="pixel text-2xl md:text-3xl">{group.name}</h3>
                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                  {group.items.join(", ")}
                </p>
                {group.testing ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                    Testing: {group.testing.join(", ")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="flex min-h-[88svh] flex-col items-center justify-center px-5 py-28 text-center md:px-10"
        >
          <div data-animate className="flex flex-col items-center">
          <h2 id="contact-heading" className="pixel text-[clamp(2.4rem,7vw,5rem)]">
            Contact
          </h2>
          {email ? (
            <a
              href={email.href}
              className="mt-10 inline-block max-w-full border-b border-ice pb-2 text-[clamp(1.2rem,2.8vw,2.15rem)] leading-snug text-ice wrap-break-word hover:text-fg"
            >
              {email.text}
            </a>
          ) : null}
          <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-xs uppercase tracking-[0.16em] text-muted">
            {profiles.map((link) => (
              <li key={link.label}>
                <ExternalLink href={link.href} className="hover:text-ice">
                  {"> "}
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-3 border-t border-line px-5 py-6 text-[0.72rem] uppercase tracking-[0.14em] text-dim md:flex-row md:items-center md:justify-between md:px-10">
        <p>{name}</p>
        <p>PSIT Kanpur</p>
        <p>Class of {education.expected}</p>
      </footer>
    </Experience>
  );
}
