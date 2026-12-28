import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { philosophy, timeline } from "@/lib/content";
import PageHeader from "@/components/site/PageHeader";
import FadeIn from "@/components/site/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.summary,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="04 — About"
        title="I build the whole path"
        lead={siteConfig.summary}
      />
      <div className="container grid gap-4 pb-10 md:grid-cols-3">
        <FadeIn>
          <div className="card p-5">
            <p className="eyebrow">School</p>
            <p>{siteConfig.education.shortSchool}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              {siteConfig.education.degree} · {siteConfig.education.year} · class of{" "}
              {siteConfig.education.expected}
            </p>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="card p-5">
            <p className="eyebrow">CGPA</p>
            <p className="font-mono text-2xl">{siteConfig.education.cgpa}</p>
          </div>
        </FadeIn>
        <FadeIn>
          <div className="card p-5">
            <p className="eyebrow">Looking for</p>
            <p className="text-sm leading-6 text-[var(--color-muted)]">
              {siteConfig.availability}
            </p>
          </div>
        </FadeIn>
      </div>

      <section className="container pb-10">
        <p className="eyebrow">How I work</p>
        <div className="grid gap-3 md:grid-cols-2">
          {philosophy.map((item) => (
            <p key={item} className="card p-4 text-sm leading-6 text-[var(--color-muted)]">
              {item}
            </p>
          ))}
        </div>
      </section>

      <section className="container pb-20">
        <div className="mb-6 flex items-end justify-between">
          <p className="eyebrow mb-0">Timeline</p>
          <Link href="/chronicles" className="text-sm text-[var(--color-muted)]">
            Full chronicle
          </Link>
        </div>
        <ol className="space-y-3">
          {timeline.slice(-5).map((entry) => (
            <li key={`${entry.year}-${entry.title}`} className="card p-5">
              <p className="font-mono text-xs text-[var(--color-faint)]">{entry.year}</p>
              <p className="mt-1 text-[var(--color-text)]">{entry.title}</p>
              <p className="mt-1 text-sm leading-6 text-[var(--color-muted)]">
                {entry.description}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
