import type { Metadata } from "next";
import { skillGroups } from "@/lib/content";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages, frameworks, and tools Udit Awasthi builds with.",
};

export default function TechniquesPage() {
  return (
    <>
      <PageHeader
        index="05 — Skills"
        title="The stack, without the theater"
        lead="Languages and tools I actually use across products, systems work, and ML experiments."
      />
      <div className="container grid gap-4 pb-20 md:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.name} className="card p-5">
            <h2 className="mb-4 text-lg tracking-tight">{group.name}</h2>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
