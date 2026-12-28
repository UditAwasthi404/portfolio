import type { Metadata } from "next";
import { skillGroups } from "@/lib/content";
import PageHeader from "@/components/site/PageHeader";

export const metadata: Metadata = {
  title: "Stack",
  description: "Platforms and infrastructure Udit Awasthi uses to ship.",
};

export default function GearPage() {
  const infra = skillGroups.find((group) => group.name === "Data & Infra");
  const frontend = skillGroups.find((group) => group.name === "Frontend & Mobile");
  const backend = skillGroups.find((group) => group.name === "Backend");

  return (
    <>
      <PageHeader
        index="06 — Stack"
        title="Tools that stay out of the way"
        lead="The everyday kit: clients, APIs, data stores, and the boring infrastructure that keeps them honest."
      />
      <div className="container grid gap-4 pb-20 lg:grid-cols-3">
        {[frontend, backend, infra].map((group) =>
          group ? (
            <section key={group.name} className="card p-5">
              <p className="eyebrow">{group.name}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-[var(--color-hairline)] py-2 font-mono text-sm text-[var(--color-muted)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null
        )}
      </div>
    </>
  );
}
