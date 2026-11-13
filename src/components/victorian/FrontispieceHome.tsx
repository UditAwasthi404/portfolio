"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { allProjects, getFeaturedProjects } from "@/lib/projects";
import { philosophy, timeline } from "@/lib/content";

export default function FrontispieceHome() {
  const featured = getFeaturedProjects().slice(0, 5);
  const recentAnnals = timeline.slice(-4);

  return (
    <div>
      <section
        className="relative flex min-h-[92dvh] items-center overflow-hidden border-b"
        style={{ borderColor: "var(--color-rule)" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 70% 40%, rgba(110,31,36,0.28), transparent 60%), radial-gradient(ellipse 50% 50% at 20% 80%, rgba(176,141,87,0.12), transparent 55%), linear-gradient(135deg, #1a1511 0%, #0f0d0b 55%, #1c1210 100%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(176,141,87,0.08) 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, rgba(176,141,87,0.05) 28px)",
          }}
        />

        <div className="vic-container relative z-[2] py-24">
          <p className="vic-eyebrow vic-fade-up">Estate Archives · {allProjects.length} Folios</p>
          <h1 className="vic-title-xl vic-fade-up mb-5">{siteConfig.name}</h1>
          <p className="vic-lead vic-fade-up-delay mb-10">
            {siteConfig.summary} Catalogued as a Victorian estate of systems,
            agents, and full-stack instruments.
          </p>
          <div className="vic-fade-up-delay flex flex-wrap gap-3">
            <Link href="/tales" className="vic-btn vic-btn--solid">
              Enter the Folios
            </Link>
            <Link href="/council" className="vic-btn">
              Correspondence
            </Link>
          </div>
        </div>
      </section>

      <section className="vic-section">
        <div className="vic-container">
          <p className="vic-eyebrow">Selected Folios</p>
          <h2 className="vic-title-lg mb-3">From the Principal Shelves</h2>
          <p className="vic-lead mb-12">
            Five treatises that define the estate — opened for inspection.
          </p>

          <div className="divide-y" style={{ borderColor: "var(--color-rule)" }}>
            {featured.map((project, i) => (
              <Link
                key={project.slug}
                href={`/tales/${project.slug}`}
                className="vic-folio grid gap-4 py-7 md:grid-cols-[4rem_1fr_auto]"
              >
                <span
                  className="text-[var(--color-brass)]"
                  style={{ fontFamily: "var(--font-small)", fontSize: "0.75rem", letterSpacing: "0.18em" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="vic-pill">{project.folioClassLabel}</span>
                    <span className="vic-pill">{project.discipline}</span>
                  </div>
                  <h3
                    className="vic-folio-title mb-2 text-2xl text-[var(--color-vellum)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="max-w-2xl text-[var(--color-mute)]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}
                  >
                    {project.tagline}
                  </p>
                </div>
                <span
                  className="self-center text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-brass)]"
                  style={{ fontFamily: "var(--font-small)" }}
                >
                  {project.year} →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/tales" className="vic-btn">
              View all {allProjects.length} folios
            </Link>
          </div>
        </div>
      </section>

      <section className="vic-section">
        <div className="vic-container grid gap-14 lg:grid-cols-2">
          <div>
            <p className="vic-eyebrow">Doctrines</p>
            <h2 className="vic-title-lg mb-8">Working Principles</h2>
            <div className="space-y-5">
              {philosophy.slice(0, 4).map((line, i) => (
                <blockquote
                  key={line}
                  className="border-l-2 pl-5"
                  style={{ borderColor: "var(--color-brass)" }}
                >
                  <span
                    className="mb-1 block text-[0.65rem] uppercase tracking-[0.22em] text-[var(--color-oxblood)]"
                    style={{ fontFamily: "var(--font-small)" }}
                  >
                    Principle {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className="m-0 text-[var(--color-parchment)]"
                    style={{ fontFamily: "var(--font-serif)", fontSize: "1.25rem" }}
                  >
                    {line}
                  </p>
                </blockquote>
              ))}
            </div>
          </div>

          <div>
            <p className="vic-eyebrow">Annals</p>
            <h2 className="vic-title-lg mb-8">Recent Entries</h2>
            <div className="space-y-5">
              {recentAnnals.map((entry) => (
                <div
                  key={`${entry.year}-${entry.title}`}
                  className="grid grid-cols-[4.5rem_1fr] gap-4 border-b pb-4"
                  style={{ borderColor: "var(--color-rule)" }}
                >
                  <span
                    className="text-[var(--color-brass)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {entry.year}
                  </span>
                  <div>
                    <h4
                      className="m-0 mb-1 text-[var(--color-vellum)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {entry.title}
                    </h4>
                    <p className="m-0 text-sm text-[var(--color-mute)]">
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/chronicles" className="vic-btn">
                Read the Annals
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="vic-section">
        <div className="vic-container text-center">
          <p className="vic-eyebrow">Correspondence</p>
          <h2 className="vic-title-lg mb-4">Open a Channel</h2>
          <p className="vic-lead mx-auto mb-8">
            For software engineering roles, systems architecture, and AI
            collaborations.
          </p>
          <Link href="/council" className="vic-btn vic-btn--solid">
            Write to the Estate
          </Link>
        </div>
      </section>
    </div>
  );
}
