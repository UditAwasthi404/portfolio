import {
  contactLinks,
  education,
  name,
  navItems,
  otherProjects,
  projects,
  role,
  skillGroups,
  summary,
  type Project,
} from "@/lib/content";

function Tags({ label, tags }: { label: string; tags: readonly string[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-tag px-2.5 py-1 text-sm text-fg"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block max-w-full font-mono text-sm underline decoration-line underline-offset-4 [overflow-wrap:anywhere] hover:decoration-fg"
    >
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ProjectEntry({
  project,
  heading: Heading,
  compact = false,
}: {
  project: Project;
  heading: "h3" | "h4";
  compact?: boolean;
}) {
  return (
    <article className={compact ? "border-t border-line py-6" : "border-t border-line py-8"}>
      <Heading
        className={
          compact
            ? "font-serif text-2xl leading-tight tracking-tight"
            : "font-serif text-3xl leading-tight tracking-tight"
        }
      >
        {project.name}
      </Heading>
      <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 max-w-2xl text-base leading-7">{project.description}</p>
      <div className="mt-5">
        <Tags label={`${project.name} technologies`} tags={project.tags} />
      </div>
      {project.href && project.repoLabel ? (
        <p className="mt-4">
          <RepoLink href={project.href} label={project.repoLabel} />
        </p>
      ) : null}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
        <header className="flex flex-col gap-12">
          <nav aria-label="Sections">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm underline decoration-line underline-offset-4 hover:decoration-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-5">
            <h1 className="font-serif text-[clamp(3.25rem,9vw,5.75rem)] leading-[0.92] tracking-[-0.03em]">
              {name}
            </h1>
            <p className="text-base text-muted">{role}</p>
            <p className="max-w-md font-serif text-2xl leading-snug italic sm:text-[1.75rem]">
              {summary}
            </p>
          </div>
        </header>

        <main id="content" tabIndex={-1} className="outline-none">
          <section id="projects" aria-labelledby="projects-heading" className="mt-24 sm:mt-32">
            <h2 id="projects-heading" className="text-sm tracking-wide text-muted">
              Projects
            </h2>
            <div className="mt-4">
              {projects.map((project) => (
                <ProjectEntry key={project.name} project={project} heading="h3" />
              ))}
            </div>

            <h3 id="other-projects" className="mt-16 text-sm tracking-wide text-muted">
              Other projects
            </h3>
            <div className="mt-4">
              {otherProjects.map((project) => (
                <ProjectEntry key={project.name} project={project} heading="h4" compact />
              ))}
            </div>
          </section>

          <section id="skills" aria-labelledby="skills-heading" className="mt-24 sm:mt-32">
            <h2 id="skills-heading" className="text-sm tracking-wide text-muted">
              Skills
            </h2>
            <dl className="mt-8 flex flex-col gap-8">
              {skillGroups.map((group) => (
                <div
                  key={group.name}
                  className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[11rem_1fr] sm:gap-8"
                >
                  <dt className="text-sm text-muted">{group.name}</dt>
                  <dd className="text-base leading-7">
                    <p>{group.items.join(", ")}</p>
                    {group.testing ? (
                      <p className="mt-2">Testing: {group.testing.join(", ")}</p>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section
            id="education"
            aria-labelledby="education-heading"
            className="mt-24 sm:mt-32"
          >
            <h2 id="education-heading" className="text-sm tracking-wide text-muted">
              Education
            </h2>
            <div className="mt-8 border-t border-line pt-6">
              <h3 className="font-serif text-3xl leading-tight tracking-tight">
                {education.school}
              </h3>
              <p className="mt-4 text-base leading-7">{education.degree}</p>
              <p className="mt-2 text-base leading-7">CGPA {education.cgpa}</p>
              <p className="mt-2 text-base leading-7">Expected {education.expected}</p>
              <p className="mt-2 text-base text-muted">{education.status}</p>
            </div>
          </section>

          <section id="contact" aria-labelledby="contact-heading" className="mt-24 sm:mt-32">
            <h2 id="contact-heading" className="text-sm tracking-wide text-muted">
              Contact
            </h2>
            <ul className="mt-6 border-t border-line">
              {contactLinks.map((link) => (
                <li key={link.label} className="border-b border-line">
                  <a
                    href={link.href}
                    {...(link.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex min-h-11 flex-col justify-center gap-1 py-3 underline-offset-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="text-sm text-muted">{link.label}</span>
                    <span className="max-w-full underline decoration-line [overflow-wrap:anywhere] hover:decoration-fg">
                      {link.text}
                      {link.external ? (
                        <span className="sr-only"> (opens in a new tab)</span>
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="mt-20 border-t border-line pt-6">
          <p className="text-sm text-muted">{name}</p>
        </footer>
      </div>
    </>
  );
}
