import Experience from "@/components/Experience";
import { projects, site, skills } from "@/lib/site";

const BOOT_LINES = [
  "[ 0.000] POWER GOOD — rails stable",
  "[ 0.004] loading kernel: udit.awasthi v2029",
  "[ 0.019] mounting /web /mobile /backend /ai",
  "[ 0.031] 6 modules found. waiting for scroll…",
];

export default function Home() {
  return (
    <Experience>
      {/* 00 — POWER */}
      <section className="chapter hero" data-chapter="0" id="power" aria-label="Intro">
        <div className="hero-inner">
          <p className="eyebrow mono">SYSTEM//BOOT · CH 00 · POWER ON</p>
          <h1 className="hero-title">
            <span className="line">Udit</span>
            <span className="line accent">Awasthi</span>
          </h1>
          <p className="hero-sub">{site.tagline}</p>
          <ol className="bootlog mono" aria-hidden="true">
            {BOOT_LINES.map((l, i) => (
              <li key={l} style={{ animationDelay: `${0.25 + i * 0.28}s` }}>
                {l}
              </li>
            ))}
          </ol>
        </div>
        <div className="scroll-cue mono" aria-hidden="true">
          <span>scroll to boot</span>
          <i />
        </div>
      </section>

      {/* 01 — ABOUT */}
      <section className="chapter" data-chapter="1" id="about" aria-labelledby="about-h">
        <div className="panel left reveal">
          <p className="eyebrow mono">CH 01 · ASSEMBLY</p>
          <h2 id="about-h">Hi, I&apos;m Udit. I build stuff.</h2>
          <p>
            Full-stack, end to end: web apps, mobile apps, backends that don&apos;t fall over, and AI that actually does
            something useful. I&apos;m doing a {site.education}, and most nights I&apos;m shipping something.
          </p>
          <p>
            This site is a chip. Every module on it is a project I built. Keep scrolling and I&apos;ll power them up one
            at a time.
          </p>
          <ul className="stats mono">
            <li>
              <b>6</b>
              <span>flagship builds</span>
            </li>
            <li>
              <b>4</b>
              <span>layers: web · mobile · backend · AI</span>
            </li>
            <li>
              <b>8.9</b>
              <span>CGPA</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 02–07 — PROJECTS */}
      {projects.map((p, i) => (
        <section
          key={p.id}
          className="chapter project"
          data-chapter={i + 2}
          id={p.id}
          aria-labelledby={`${p.id}-h`}
          style={{ ["--c" as string]: p.color }}
        >
          <div className={`panel ${i % 2 === 0 ? "right" : "left"} reveal`}>
            <p className="eyebrow mono">
              CH {String(i + 2).padStart(2, "0")} · {p.code}
              {p.status ? <span className="pill">{p.status}</span> : null}
            </p>
            <h2 id={`${p.id}-h`}>{p.name}</h2>
            <p className="kicker">{p.kicker}</p>
            <p>{p.blurb}</p>
            <ul className="points">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <ul className="chips mono">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <a className="btn" href={p.href} target="_blank" rel="noreferrer">
              Open the source ↗
            </a>
          </div>
        </section>
      ))}

      {/* 08 — STACK */}
      <section className="chapter" data-chapter="8" id="stack" aria-labelledby="stack-h">
        <div className="panel wide reveal">
          <p className="eyebrow mono">CH 08 · THE BUS</p>
          <h2 id="stack-h">Everything&apos;s wired together.</h2>
          <p>The stuff I reach for, grouped by which lane of the bus it rides on.</p>
          <div className="bus">
            {skills.map((b) => (
              <div className="lane" key={b.bus}>
                <span className="mono lane-name">{b.bus}</span>
                <ul>
                  {b.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 — SHIP */}
      <section className="chapter final" data-chapter="9" id="ship" aria-labelledby="ship-h">
        <div className="panel center reveal">
          <p className="eyebrow mono">CH 09 · SHIP IT</p>
          <h2 id="ship-h">System online. Let&apos;s build something.</h2>
          <p>
            Open to internships and fun collabs. Got an idea, a role, or a bug you can&apos;t kill? Say hi.
          </p>
          <div className="cta">
            <a className="btn solid" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <ul className="links mono">
            <li>
              <a href={site.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            </li>
            <li>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </li>
            <li>
              <a href={site.links.gitlab} target="_blank" rel="noreferrer">GitLab ↗</a>
            </li>
            <li>
              <a href={site.links.profile3d} target="_blank" rel="noreferrer">3D GitHub profile ↗</a>
            </li>
          </ul>
          <p className="fine mono">© 2026 {site.name} · {site.location} · built with Next.js, three.js and GSAP</p>
        </div>
      </section>
    </Experience>
  );
}
