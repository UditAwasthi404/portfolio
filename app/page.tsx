import { Experience } from "@/components/experience";
import { Preloader } from "@/components/preloader";
import { SiteHeader } from "@/components/site-header";
import { SplitLine } from "@/components/split-line";
import { WebglRoot } from "@/components/webgl-root";
import { WorkStrip } from "@/components/work-strip";
import {
  allProjects,
  contactLinks,
  education,
  name,
  role,
  skillGroups,
  summary,
} from "@/lib/content";

const marqueeText = skillGroups
  .flatMap((group) => [...group.items, ...(group.testing ?? [])])
  .join("   —   ");

export default function Home() {
  const email = contactLinks.find((link) => link.label === "Email");
  const profiles = contactLinks.filter((link) => link.label !== "Email");

  return (
    <>
      <Preloader />
      <WebglRoot />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Experience>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="page-shell outline-none">
          <section id="top" className="hero" aria-labelledby="intro-heading">
            <h1 id="intro-heading">
              <SplitLine text="Udit" />
              <br />
              <SplitLine text="Awasthi" />
            </h1>
            <p className="hero-role" data-rise>
              {role}
            </p>
            <p className="hero-summary" data-rise>
              {summary}
            </p>
          </section>

          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              <span>{marqueeText}</span>
              <span>{marqueeText}</span>
            </div>
          </div>

          <section id="work" className="work" aria-labelledby="work-heading">
            <div className="work-heading">
              <h2 id="work-heading">Selected work</h2>
              <p className="eyebrow">
                {String(allProjects.length).padStart(2, "0")} projects
              </p>
            </div>
            <WorkStrip />
          </section>

          <section id="about" className="about" aria-labelledby="about-heading">
            <p className="eyebrow">About</p>
            <h2 id="about-heading">{role}</h2>
            <p className="lede">{summary}</p>
            <div className="education">
              <h3>Education</h3>
              <p>{education.degree}</p>
              <p>{education.school}</p>
              <p>CGPA {education.cgpa}</p>
              <p>Expected {education.expected}</p>
              <p>{education.status}</p>
            </div>
            <div className="skill-list">
              {skillGroups.map((group) => (
                <div key={group.name}>
                  <h3>{group.name}</h3>
                  <p>{group.items.join(", ")}</p>
                  {group.testing ? <p>Testing: {group.testing.join(", ")}</p> : null}
                </div>
              ))}
            </div>
          </section>

          <section id="contact" className="contact" aria-labelledby="contact-heading">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading">{name}</h2>
            {email ? (
              <a className="contact-mail" href={email.href} data-magnetic>
                {email.text}
              </a>
            ) : null}
            <ul className="contact-links">
              {profiles.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" data-magnetic>
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>
        <footer className="site-footer">
          <p>{name}</p>
          <p>PSIT Kanpur</p>
          <p>Class of {education.expected}</p>
        </footer>
      </Experience>
    </>
  );
}
