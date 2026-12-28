import type { Metadata } from "next";
import { timeline } from "@/lib/content";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Timeline",
  description: "A short chronicle of how Udit Awasthi started building software.",
};

export default function ChroniclesPage() {
  return (
    <>
      <PageHeader
        index="04 — Timeline"
        title="How I got here"
        lead="School, first programs, and the projects that pulled me toward systems and products."
      />
      <ol className="container space-y-3 pb-20">
        {timeline.map((entry) => (
          <li key={`${entry.year}-${entry.title}`} className="card p-5">
            <p className="font-mono text-xs text-[var(--color-faint)]">
              {entry.year} · {entry.type}
            </p>
            <h2 className="mt-1 text-lg tracking-tight">{entry.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
