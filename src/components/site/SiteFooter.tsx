import Link from "next/link";
import { siteConfig } from "@/lib/config";
import CopyEmail from "./CopyEmail";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-hairline-strong)] bg-[var(--color-surface)]">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.3fr_0.85fr_0.85fr]">
        <div>
          <p className="font-serif text-xl tracking-[-0.02em] text-[var(--color-text)]">
            {siteConfig.name}
          </p>
          <p className="mt-2.5 max-w-sm text-sm leading-6 text-[var(--color-muted)]">
            {siteConfig.role} · {siteConfig.education.shortSchool} (&apos;
            {siteConfig.education.expected.slice(-2)}). Compiled notes, tools, and
            field experiments.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a className="editorial-link" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <CopyEmail />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">Directory</p>
          <ul className="space-y-2 text-sm text-[var(--color-muted)]">
            {[
              ["/", "Home"],
              ["/work", "Selected Work"],
              ["/about", "About"],
              ["/writing", "Writing"],
              ["/shrines", "Observatory"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition-colors hover:text-[var(--color-blueprint)]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Links</p>
          <ul className="space-y-2 text-sm text-[var(--color-muted)]">
            <li>
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--color-blueprint)]"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--color-blueprint)]"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteConfig.githubWorld.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[var(--color-blueprint)]"
              >
                3D GitHub World
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-hairline)]">
        <div className="container flex flex-col gap-2 py-4 font-mono text-[0.65rem] tracking-[0.06em] uppercase text-[var(--color-faint)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · Edition 2026
          </p>
          <p>Press ⌘K for index</p>
        </div>
      </div>
    </footer>
  );
}
