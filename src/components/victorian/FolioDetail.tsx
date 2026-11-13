"use client";

import React from "react";
import Link from "next/link";
import type { EnrichedProject } from "@/lib/projects";

export default function FolioDetail({
  project,
  prev,
  next,
}: {
  project: EnrichedProject;
  prev: EnrichedProject;
  next: EnrichedProject;
}) {
  return (
    <div>
      <section
        className="border-b"
        style={{ borderColor: "var(--color-rule)", padding: "4.5rem 0 3.5rem" }}
      >
        <div className="vic-container">
          <Link
            href="/tales"
            className="mb-8 inline-block text-[0.7rem] uppercase tracking-[0.22em] text-[var(--color-brass)]"
            style={{ fontFamily: "var(--font-small)" }}
          >
            ← Return to Folios
          </Link>
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="vic-pill">{project.folioClassLabel}</span>
            <span className="vic-pill">{project.discipline}</span>
            <span className="vic-pill">{project.year}</span>
          </div>
          <h1 className="vic-title-lg mb-3">{project.title}</h1>
          <p
            className="mb-4 text-[var(--color-brass)]"
            style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem" }}
          >
            {project.folioTitle}
          </p>
          <p className="vic-lead mb-6">{project.tagline}</p>
          <p
            className="max-w-3xl italic text-[var(--color-mute)]"
            style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}
          >
            “{project.epigraph}”
          </p>
        </div>
      </section>

      <section className="vic-section">
        <div className="vic-container grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-10">
            <Block title="Abstract" body={project.description} />
            <Block title="Mission" body={project.mission} />
            <Block title="Problem" body={project.problem} />
            <Block title="Solution" body={project.solution} />
            <Block title="Architecture" body={project.architecture} />

            <div>
              <h2 className="vic-eyebrow">Objectives</h2>
              <ul className="mt-4 space-y-3">
                {project.objectives.map((o) => (
                  <li
                    key={o}
                    className="border-l-2 pl-4 text-[var(--color-parchment)]"
                    style={{ borderColor: "var(--color-brass)" }}
                  >
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="vic-eyebrow">Challenges</h2>
              <ul className="mt-4 space-y-3">
                {project.challenges.map((c) => (
                  <li key={c} className="text-[var(--color-mute)]">
                    — {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="vic-eyebrow">System Layers</h2>
              <div className="mt-4 space-y-5">
                {project.systemLayers.map((layer) => (
                  <div
                    key={layer.layer}
                    className="border-b pb-4"
                    style={{ borderColor: "var(--color-rule)" }}
                  >
                    <h3
                      className="m-0 mb-1 text-[var(--color-vellum)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {layer.layer}
                    </h3>
                    <p className="m-0 mb-2 text-sm text-[var(--color-brass)]">
                      {layer.role}
                    </p>
                    <p className="m-0 text-[var(--color-mute)]">{layer.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div
              className="border p-6"
              style={{ borderColor: "var(--color-rule)", background: "rgba(26,23,20,0.65)" }}
            >
              <p className="vic-eyebrow">Medal</p>
              <h3
                className="mb-2 text-xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {project.seal.name}
              </h3>
              <p className="mb-3 text-sm text-[var(--color-brass)]">
                {project.seal.type}
              </p>
              <p className="m-0 text-sm text-[var(--color-mute)]">
                {project.seal.effect}
              </p>
            </div>

            <div>
              <p className="vic-eyebrow">Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="vic-pill">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="vic-eyebrow">Measures</p>
              <div className="mt-3 space-y-3">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div
                      className="text-xl text-[var(--color-brass-bright)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {m.value}
                    </div>
                    <div className="text-sm text-[var(--color-parchment)]">
                      {m.label}
                    </div>
                    <div className="text-xs text-[var(--color-mute)]">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="vic-btn vic-btn--solid w-full justify-center"
              >
                Open Repository
              </a>
            ) : null}

            <p className="text-sm text-[var(--color-mute)]">
              {project.locationName}
              <br />
              {project.wingLabel}
            </p>
          </aside>
        </div>
      </section>

      <section
        className="border-t"
        style={{ borderColor: "var(--color-rule)", padding: "2.5rem 0 4rem" }}
      >
        <div className="vic-container flex flex-col justify-between gap-6 sm:flex-row">
          <Link href={`/tales/${prev.slug}`} className="vic-btn">
            ← {prev.title}
          </Link>
          <Link href={`/tales/${next.slug}`} className="vic-btn">
            {next.title} →
          </Link>
        </div>
      </section>
    </div>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="vic-eyebrow">{title}</h2>
      <p
        className="mt-3 m-0 text-[var(--color-parchment)]"
        style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", lineHeight: 1.7 }}
      >
        {body}
      </p>
    </div>
  );
}
