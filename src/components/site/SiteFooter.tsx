import Link from "next/link";
import { siteConfig } from "@/lib/config";
import CopyEmail from "./CopyEmail";

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-hairline)]">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-[var(--color-text)]">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {siteConfig.role} · {siteConfig.education.shortSchool}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a className="btn" href={siteConfig.github.url} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="btn" href={siteConfig.linkedin.url} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={`mailto:${siteConfig.email}`}>
            Email
          </a>
          <CopyEmail />
          <Link className="btn" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
