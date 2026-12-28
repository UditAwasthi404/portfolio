import type { Metadata } from "next";
import Link from "next/link";
import { getWritingDocs } from "@/lib/mdx";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes, field reports, and experiments written in MDX.",
};

export default function WritingPage() {
  const docs = getWritingDocs();

  return (
    <>
      <PageHeader
        index="09 — Writing"
        title="Notes and reports"
        lead="Short MDX pieces: origins, field reports, experiments, and what comes next."
      />
      <div className="container grid gap-3 pb-20">
        {docs.map((doc) => (
          <Link key={doc.href} href={doc.href} className="card flex min-h-[7.5rem] flex-col p-5">
            <p className="eyebrow mb-2">{doc.collection}</p>
            <h2 className="text-xl tracking-tight">{doc.title}</h2>
            {doc.description ? (
              <p className="mt-2 text-sm text-[var(--color-muted)]">{doc.description}</p>
            ) : null}
          </Link>
        ))}
      </div>
    </>
  );
}
