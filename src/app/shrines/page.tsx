import type { Metadata } from "next";
import Link from "next/link";
import ObservatoryView from "@/components/views/ObservatoryView";
import { getWritingDocs } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Observatory",
  description: "Live GitHub signals and writing from Udit Awasthi.",
};

export default function ShrinesPage() {
  const docs = getWritingDocs();

  return (
    <>
      <ObservatoryView />
      <section className="container pb-20">
        <p className="eyebrow">Writing</p>
        <div className="grid gap-3 md:grid-cols-2">
          {docs.map((doc) => (
            <Link key={doc.href} href={doc.href} className="card p-5">
              <p className="text-sm text-[var(--color-text)]">{doc.title}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {doc.description || doc.collection}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
