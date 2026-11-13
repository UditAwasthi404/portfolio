"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  allProjects,
  getProjectsByWing,
  type EnrichedProject,
  type EstateWing,
} from "@/lib/projects";
import { estateWings } from "@/lib/victorian-lore";

export default function AtlasView() {
  const [selected, setSelected] = useState<EnrichedProject>(allProjects[0]);
  const [wingFilter, setWingFilter] = useState<EstateWing | "all">("all");

  const markers =
    wingFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.wing === wingFilter);

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Cartography</p>
          <h1 className="vic-title-lg mb-3">Estate Atlas</h1>
          <p className="vic-lead mb-10">
            Survey the North, Central, and South wings. Select any folio marker
            to inspect its place in the archive.
          </p>

          <div className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              className="vic-btn"
              style={{
                borderColor:
                  wingFilter === "all" ? "var(--color-brass)" : "var(--color-rule)",
              }}
              onClick={() => setWingFilter("all")}
            >
              Entire Estate
            </button>
            {estateWings.map((w) => (
              <button
                key={w.id}
                type="button"
                className="vic-btn"
                style={{
                  borderColor:
                    wingFilter === w.id
                      ? "var(--color-brass)"
                      : "var(--color-rule)",
                }}
                onClick={() => setWingFilter(w.id)}
              >
                {w.name}
              </button>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr]">
            <div
              className="relative min-h-[420px] border"
              style={{
                borderColor: "var(--color-rule)",
                background:
                  "radial-gradient(ellipse at center, rgba(176,141,87,0.08), transparent 60%), #171410",
              }}
            >
              {markers.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelected(p)}
                  title={p.title}
                  className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform hover:scale-150"
                  style={{
                    left: `${p.mapCoords.x}%`,
                    top: `${p.mapCoords.y}%`,
                    background:
                      selected.slug === p.slug
                        ? "var(--color-oxblood)"
                        : "var(--color-brass)",
                    borderColor: "var(--color-vellum)",
                    boxShadow:
                      selected.slug === p.slug
                        ? "0 0 0 4px rgba(110,31,36,0.35)"
                        : "none",
                  }}
                />
              ))}
              <div
                className="absolute bottom-4 left-4 text-[0.65rem] uppercase tracking-[0.2em] text-[var(--color-mute)]"
                style={{ fontFamily: "var(--font-small)" }}
              >
                {markers.length} markers plotted
              </div>
            </div>

            <div
              className="border p-6"
              style={{ borderColor: "var(--color-rule)", background: "rgba(26,23,20,0.7)" }}
            >
              <span className="vic-pill mb-3 inline-block">
                {selected.folioClassLabel}
              </span>
              <h2
                className="mb-2 text-2xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {selected.title}
              </h2>
              <p className="mb-2 text-sm text-[var(--color-brass)]">
                {selected.locationName}
              </p>
              <p
                className="mb-6 text-[var(--color-mute)]"
                style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}
              >
                {selected.tagline}
              </p>
              <Link href={`/tales/${selected.slug}`} className="vic-btn vic-btn--solid">
                Open Folio
              </Link>
            </div>
          </div>

          <div className="mt-16 space-y-12">
            {estateWings.map((w) => {
              const list = getProjectsByWing(w.id);
              return (
                <div key={w.id}>
                  <div
                    className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b pb-3"
                    style={{ borderColor: "var(--color-rule-strong)" }}
                  >
                    <div>
                      <h3
                        className="m-0 text-xl text-[var(--color-brass-bright)]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {w.name}
                      </h3>
                      <p className="m-0 text-sm text-[var(--color-mute)]">
                        {w.focus}
                      </p>
                    </div>
                    <span
                      className="text-[0.7rem] uppercase tracking-[0.18em] text-[var(--color-mute)]"
                      style={{ fontFamily: "var(--font-small)" }}
                    >
                      {list.length} folios
                    </span>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    {list.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/tales/${p.slug}`}
                        className="vic-folio border-none py-3"
                      >
                        <span className="vic-folio-title text-lg text-[var(--color-vellum)]" style={{ fontFamily: "var(--font-display)" }}>
                          {p.title}
                        </span>
                        <p className="m-0 mt-1 text-sm text-[var(--color-mute)]">
                          {p.tagline}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
