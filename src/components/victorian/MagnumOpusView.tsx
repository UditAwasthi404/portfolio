"use client";

import React from "react";
import Link from "next/link";
import { getMagnumProjects } from "@/lib/projects";

export default function MagnumOpusView() {
  const works = getMagnumProjects();

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Principal Gallery</p>
          <h1 className="vic-title-lg mb-3">Magnum Opus</h1>
          <p className="vic-lead mb-14">
            Flagship architectures — the estate&apos;s most consequential systems,
            presented without ornament beyond the work itself.
          </p>

          <div className="space-y-14">
            {works.map((project, index) => (
              <article
                key={project.slug}
                className="grid gap-8 border-b pb-14 lg:grid-cols-2"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                  <div
                    className="flex min-h-[240px] items-end border p-6"
                    style={{
                      borderColor: "var(--color-rule)",
                      background:
                        "linear-gradient(160deg, rgba(110,31,36,0.25), rgba(18,16,14,0.9))",
                    }}
                  >
                    <div>
                      <span className="vic-pill mb-3 inline-block">
                        {project.discipline}
                      </span>
                      <p
                        className="m-0 text-[var(--color-brass)]"
                        style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}
                      >
                        {project.locationName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
                  <p className="vic-eyebrow">
                    {project.folioClassLabel} · {project.year}
                  </p>
                  <h2
                    className="mb-3 text-3xl text-[var(--color-vellum)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h2>
                  <p
                    className="mb-4 text-[var(--color-brass)]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
                  >
                    {project.tagline}
                  </p>
                  <p className="mb-6 text-[var(--color-mute)]">{project.description}</p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.stack.slice(0, 6).map((s) => (
                      <span key={s} className="vic-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/tales/${project.slug}`}
                    className="vic-btn vic-btn--solid"
                  >
                    Read Treatise
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
