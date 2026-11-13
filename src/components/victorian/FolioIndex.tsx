"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  allProjects,
  type DisciplineType,
  type EstateWing,
  type FolioClass,
} from "@/lib/projects";

export default function FolioIndex() {
  const [folioClass, setFolioClass] = useState<FolioClass | "all">("all");
  const [wing, setWing] = useState<EstateWing | "all">("all");
  const [discipline, setDiscipline] = useState<DisciplineType | "all">("all");

  const filtered = useMemo(() => {
    return allProjects.filter((p) => {
      if (folioClass !== "all" && p.folioClass !== folioClass) return false;
      if (wing !== "all" && p.wing !== wing) return false;
      if (discipline !== "all" && p.discipline !== discipline) return false;
      return true;
    });
  }, [folioClass, wing, discipline]);

  return (
    <div>
      <section className="vic-section border-b" style={{ borderColor: "var(--color-rule)", paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Library</p>
          <h1 className="vic-title-lg mb-3">Folios</h1>
          <p className="vic-lead">
            {allProjects.length} engineering treatises arranged by wing,
            discipline, and class.
          </p>
        </div>
      </section>

      <section className="vic-section">
        <div className="vic-container">
          <div className="mb-10 flex flex-wrap gap-6">
            <FilterGroup
              label="Class"
              value={folioClass}
              onChange={(v) => setFolioClass(v as FolioClass | "all")}
              options={[
                ["all", "All"],
                ["magnum", "Magnum"],
                ["workshop", "Workshop"],
                ["apprentice", "Apprentice"],
                ["study", "Study"],
              ]}
            />
            <FilterGroup
              label="Wing"
              value={wing}
              onChange={(v) => setWing(v as EstateWing | "all")}
              options={[
                ["all", "All"],
                ["north", "North"],
                ["central", "Central"],
                ["south", "South"],
              ]}
            />
            <FilterGroup
              label="Discipline"
              value={discipline}
              onChange={(v) => setDiscipline(v as DisciplineType | "all")}
              options={[
                ["all", "All"],
                ["foundation", "Foundation"],
                ["flow", "Flow"],
                ["craft", "Craft"],
                ["vision", "Vision"],
              ]}
            />
          </div>

          <p
            className="mb-6 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-mute)]"
            style={{ fontFamily: "var(--font-small)" }}
          >
            Showing {filtered.length} of {allProjects.length}
          </p>

          <div>
            {filtered.map((p, i) => (
              <Link
                key={p.slug}
                href={`/tales/${p.slug}`}
                className="vic-folio grid gap-3 py-6 md:grid-cols-[3.5rem_1fr_8rem]"
              >
                <span
                  className="text-[var(--color-brass)]"
                  style={{ fontFamily: "var(--font-small)", fontSize: "0.72rem", letterSpacing: "0.16em" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="mb-2 flex flex-wrap gap-2">
                    <span className="vic-pill">{p.folioClassLabel}</span>
                    <span className="vic-pill">{p.wingLabel.split("·")[0].trim()}</span>
                  </div>
                  <h2
                    className="vic-folio-title m-0 mb-2 text-2xl text-[var(--color-vellum)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {p.title}
                  </h2>
                  <p
                    className="m-0 max-w-3xl text-[var(--color-mute)]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.12rem" }}
                  >
                    {p.tagline}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.slice(0, 5).map((s) => (
                      <span
                        key={s}
                        className="text-[0.7rem] text-[var(--color-mute)]"
                        style={{ fontFamily: "var(--font-small)" }}
                      >
                        {s}
                        {s !== p.stack.slice(0, 5).at(-1) ? " ·" : ""}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  className="text-[0.72rem] uppercase tracking-[0.16em] text-[var(--color-brass)] md:text-right"
                  style={{ fontFamily: "var(--font-small)" }}
                >
                  {p.year}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <div>
      <p
        className="mb-2 text-[0.65rem] uppercase tracking-[0.22em] text-[var(--color-mute)]"
        style={{ fontFamily: "var(--font-small)" }}
      >
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {options.map(([id, name]) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className="vic-btn"
            style={{
              padding: "0.45rem 0.8rem",
              borderColor:
                value === id ? "var(--color-brass)" : "var(--color-rule)",
              color:
                value === id
                  ? "var(--color-brass-bright)"
                  : "var(--color-mute)",
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
