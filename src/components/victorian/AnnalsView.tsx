"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import {
  timeline,
  philosophy,
  readingList,
  experiments,
  futureItems,
  skillGroups,
} from "@/lib/content";

export default function AnnalsView() {
  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Memoir</p>
          <h1 className="vic-title-lg mb-3">Annals</h1>
          <p className="vic-lead mb-4">
            {siteConfig.role}. {siteConfig.summary}
          </p>
          <p className="mb-14 text-sm text-[var(--color-mute)]">
            {siteConfig.education.degree} · {siteConfig.education.school} · CGPA{" "}
            {siteConfig.education.cgpa}
          </p>

          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="vic-eyebrow">Timeline</p>
              <h2 className="vic-title-lg mb-6" style={{ fontSize: "1.8rem" }}>
                Chronicle
              </h2>
              <div className="space-y-5">
                {timeline.map((entry) => (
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
                      <h3
                        className="m-0 mb-1 text-[var(--color-vellum)]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {entry.title}
                      </h3>
                      <p className="m-0 text-sm text-[var(--color-mute)]">
                        {entry.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="vic-eyebrow">Doctrine</p>
              <h2 className="vic-title-lg mb-6" style={{ fontSize: "1.8rem" }}>
                Principles
              </h2>
              <div className="space-y-4">
                {philosophy.map((line, i) => (
                  <blockquote
                    key={line}
                    className="border-l-2 pl-4"
                    style={{ borderColor: "var(--color-brass)" }}
                  >
                    <span className="vic-eyebrow">0{i + 1}</span>
                    <p
                      className="m-0 text-[var(--color-parchment)]"
                      style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}
                    >
                      {line}
                    </p>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          <div className="vic-rule my-14" />

          <p className="vic-eyebrow">Competencies</p>
          <h2 className="vic-title-lg mb-8" style={{ fontSize: "1.8rem" }}>
            Skill Register
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <h3
                  className="mb-2 text-[var(--color-brass)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {group.name}
                </h3>
                <p className="m-0 text-sm text-[var(--color-mute)]">
                  {group.items.join(", ")}
                </p>
                {"testing" in group && group.testing ? (
                  <p className="m-0 mt-2 text-xs text-[var(--color-mute)]">
                    Testing: {group.testing.join(", ")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="vic-rule my-14" />

          <div className="grid gap-12 lg:grid-cols-3">
            <div>
              <p className="vic-eyebrow">Library</p>
              <h3
                className="mb-4 text-xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Reading
              </h3>
              <ul className="space-y-3">
                {readingList.map((book) => (
                  <li key={book.title} className="text-sm text-[var(--color-mute)]">
                    <span className="text-[var(--color-parchment)]">{book.title}</span>
                    <br />
                    {book.author} · {book.category}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="vic-eyebrow">Notebook</p>
              <h3
                className="mb-4 text-xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Experiments
              </h3>
              <ul className="space-y-3">
                {experiments.map((ex) => (
                  <li key={ex.slug} className="text-sm text-[var(--color-mute)]">
                    <span className="text-[var(--color-parchment)]">{ex.title}</span>
                    <br />
                    {ex.status} · {ex.date}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="vic-eyebrow">Horizon</p>
              <h3
                className="mb-4 text-xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Forthcoming
              </h3>
              <ul className="space-y-3">
                {futureItems.map((item) => (
                  <li key={item.title} className="text-sm text-[var(--color-mute)]">
                    <span className="text-[var(--color-parchment)]">{item.title}</span>
                    <br />
                    {item.timeline} · {item.priority}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14">
            <Link href="/council" className="vic-btn vic-btn--solid">
              Open Correspondence
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
