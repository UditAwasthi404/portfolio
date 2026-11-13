"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getProjectsByDiscipline, type DisciplineType } from "@/lib/projects";
import { disciplines } from "@/lib/victorian-lore";

export default function DisciplinesView() {
  const [active, setActive] = useState<DisciplineType>("foundation");
  const current = disciplines.find((d) => d.id === active) ?? disciplines[0];
  const related = getProjectsByDiscipline(active);

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Craft</p>
          <h1 className="vic-title-lg mb-3">Disciplines</h1>
          <p className="vic-lead mb-10">
            Four schools of practice — Foundation, Flow, Craft, and Vision —
            against which every folio is classified.
          </p>

          <div className="mb-10 flex flex-wrap gap-2">
            {disciplines.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActive(d.id)}
                className="vic-btn"
                style={{
                  borderColor:
                    active === d.id ? d.accent : "var(--color-rule)",
                  color: active === d.id ? d.accent : "var(--color-mute)",
                }}
              >
                {d.name}
              </button>
            ))}
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2
                className="mb-2 text-3xl"
                style={{ fontFamily: "var(--font-display)", color: current.accent }}
              >
                {current.name}
              </h2>
              <p
                className="mb-4 text-[var(--color-brass)]"
                style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
              >
                {current.subtitle}
              </p>
              <p className="mb-3 text-sm text-[var(--color-mute)]">
                Effective against: {current.counterTarget}
              </p>
              <p
                className="mb-8 text-[var(--color-parchment)]"
                style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}
              >
                {current.philosophy}
              </p>

              <div className="space-y-5">
                {current.techniques.map((t) => (
                  <div
                    key={t.name}
                    className="border-l-2 pl-4"
                    style={{ borderColor: current.accent }}
                  >
                    <h3
                      className="m-0 mb-1 text-[var(--color-vellum)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {t.name}
                    </h3>
                    <p className="m-0 mb-2 text-xs uppercase tracking-[0.16em] text-[var(--color-brass)]">
                      {t.mastery}
                    </p>
                    <p className="m-0 mb-2 text-sm text-[var(--color-mute)]">
                      {t.description}
                    </p>
                    <p className="m-0 text-xs text-[var(--color-mute)]">
                      {t.tools.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="vic-eyebrow">Related Folios</p>
              <div className="mt-4 space-y-3">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/tales/${p.slug}`}
                    className="vic-folio block border-b py-4"
                    style={{ borderColor: "var(--color-rule)" }}
                  >
                    <span
                      className="vic-folio-title text-lg text-[var(--color-vellum)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {p.title}
                    </span>
                    <p className="m-0 mt-1 text-sm text-[var(--color-mute)]">
                      {p.tagline}
                    </p>
                  </Link>
                ))}
                {related.length === 0 ? (
                  <p className="text-[var(--color-mute)]">No folios in this school yet.</p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
