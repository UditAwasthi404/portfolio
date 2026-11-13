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
  secretContent,
} from "@/lib/content";
import { useTsushima } from "./TsushimaContext";
import { BatmanChroniclesView } from "@/components/batman/BatmanSectionViews";
import { AxiomTrajectoryView } from "@/components/axiom/AxiomSectionViews";

export default function ChroniclesLoreView() {
  const { realm } = useTsushima();
  if (realm === "axiom") {
    return <AxiomTrajectoryView />;
  }
  if (realm === "batman") {
    return <BatmanChroniclesView />;
  }
  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "66dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/tale-pavilion.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          年代記
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            RECORDS OF CLAN AWASTHI · 年代記 · ORIGINS & BUSHIDO
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Chronicles of the Ghost
          </h1>
          <p className="got-lead">
            Every engineer has an origin story. Mine began not with a grand
            vision, but with curiosity — a first C and Python script in school,
            followed by the realization that entire worlds could be forged
            through code.
          </p>
        </div>
      </section>

      {/* Section 1: Origin Narrative & Personal Reflections */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "4.5rem",
              alignItems: "start",
            }}
          >
            <div>
              <p className="got-eyebrow">CHAPTER I · 覚醒 · THE AWAKENING</p>
              <h2 className="got-title-lg" style={{ marginBottom: "1.5rem" }}>
                From First Lines of Code to Distributed Realms
              </h2>
              <p
                style={{
                  fontSize: "1.12rem",
                  lineHeight: 1.85,
                  color: "var(--color-washi)",
                  marginBottom: "1.5rem",
                }}
              >
                The first program was nothing special — a few lines of code that
                printed text to a screen. Yet it was the first time I felt the
                power of creation: the machine did exactly what it was commanded
                to do. No ambiguity. Pure logic.
              </p>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.85,
                  color: "var(--color-parchment)",
                  marginBottom: "2rem",
                }}
              >
                From Class 9 Python scripts in 2021 to B.Tech Computer Science
                studies, TechExpo finalist surveillance systems, and flagship
                platforms like <strong>Zynon</strong>,{" "}
                <strong>LiveScope</strong>, <strong>Kairos</strong>, and{" "}
                <strong>TinyRedis</strong>, every late night debugging and every
                architectural iteration has been guided by one rule: learn by
                building the real thing.
              </p>

              <div className="got-haiku-card">
                <div>“Start before you are ready.</div>
                <div>The journey gives the blade its edge;</div>
                <div>The destination gives it meaning.”</div>
              </div>
            </div>

            {/* Current Obsessions & Lessons Learned */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div className="got-card">
                <span className="got-card__corner">執念</span>
                <p className="got-eyebrow">CURRENT OBSESSIONS</p>
                <h3
                  style={{
                    margin: "0 0 1.25rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--color-washi)",
                  }}
                >
                  What Drives the Forge Today
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.85rem",
                  }}
                >
                  {secretContent.currentObsessions.map((obs) => (
                    <li
                      key={obs}
                      style={{
                        paddingLeft: "1rem",
                        borderLeft: "2px solid var(--color-gold)",
                        color: "var(--color-parchment)",
                      }}
                    >
                      {obs}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="got-card">
                <span className="got-card__corner">教訓</span>
                <p className="got-eyebrow">LESSONS ETCHED IN STEEL</p>
                <h3
                  style={{
                    margin: "0 0 1.25rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.45rem",
                    color: "var(--color-washi)",
                  }}
                >
                  Hard-Won Maxims
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.85rem",
                  }}
                >
                  {secretContent.lessonsLearned.map((lesson) => (
                    <li
                      key={lesson}
                      style={{
                        paddingLeft: "1rem",
                        borderLeft: "2px solid var(--color-crimson)",
                        color: "var(--color-parchment)",
                      }}
                    >
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Full Chronological Timeline (2021–2026) */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">CHAPTER II · 年表 · THE PATH WALKED</p>
            <h2 className="got-title-lg">
              Timeline of Milestones & Campaigns (2021–2026)
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
              gap: "2rem",
            }}
          >
            {timeline.map((item, idx) => (
              <div key={`${item.year}-${item.title}`} className="got-card">
                <span className="got-card__corner">0{idx + 1}</span>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.65rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem",
                      fontWeight: 800,
                      color: "var(--color-gold)",
                    }}
                  >
                    {item.year}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-crimson)",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.type}
                  </span>
                </div>
                <h3
                  style={{
                    margin: "0 0 0.65rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--color-parchment)",
                    fontSize: "0.95rem",
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Bushido Code & Library of Scrolls */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "3.5rem",
            }}
          >
            {/* Bushido Principles */}
            <div>
              <p className="got-eyebrow">CHAPTER III · 武士道 · DOCTRINE</p>
              <h2 className="got-title-lg" style={{ marginBottom: "2rem" }}>
                Code of the Ghost Engineer
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                {philosophy.map((rule, i) => (
                  <div key={rule} className="got-card">
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.22em",
                        color: "var(--color-gold)",
                        display: "block",
                        marginBottom: "0.4rem",
                      }}
                    >
                      TENET 0{i + 1}
                    </span>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.35rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      {rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Library of Scrolls (Reading List) */}
            <div>
              <p className="got-eyebrow">CHAPTER IV · 書庫 · SACRED TEXTS</p>
              <h2 className="got-title-lg" style={{ marginBottom: "2rem" }}>
                Scrolls & Books in the Sanctuary
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {[...readingList, ...secretContent.favoriteBooks.map((b) => ({ ...b, category: "Philosophy" }))].map(
                  (book) => (
                    <div
                      key={book.title}
                      style={{
                        padding: "1.15rem 1.5rem",
                        border: "1px solid var(--color-line)",
                        background: "rgba(20, 20, 27, 0.75)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <strong
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.05rem",
                            color: "var(--color-washi)",
                            display: "block",
                          }}
                        >
                          {book.title}
                        </strong>
                        <span
                          style={{
                            fontSize: "0.86rem",
                            color: "var(--color-parchment)",
                          }}
                        >
                          by {book.author}
                        </span>
                      </div>
                      <span
                        style={{
                          padding: "0.25rem 0.65rem",
                          border: "1px solid var(--color-line-strong)",
                          fontFamily: "var(--font-display)",
                          fontSize: "0.68rem",
                          letterSpacing: "0.16em",
                          color: "var(--color-gold)",
                          textTransform: "uppercase",
                        }}
                      >
                        {book.category}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Field Experiments & Future Horizon Campaigns */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">CHAPTER V · 未来の陣 · HORIZON CAMPAIGNS</p>
            <h2 className="got-title-lg">
              Active Experiments & Future War Plans
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "2rem",
              marginBottom: "3.5rem",
            }}
          >
            {futureItems.map((item) => (
              <div key={item.title} className="got-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.category} · {item.priority}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.72rem",
                      color: "var(--color-crimson)",
                    }}
                  >
                    {item.timeline}
                  </span>
                </div>
                <h3
                  style={{
                    margin: "0 0 0.6rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--color-parchment)",
                    fontSize: "0.92rem",
                  }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {experiments.map((exp) => (
              <div key={exp.slug} className="got-card">
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.66rem",
                    letterSpacing: "0.2em",
                    color: "var(--color-crimson)",
                    textTransform: "uppercase",
                  }}
                >
                  EXPERIMENT · {exp.status} · {exp.date}
                </span>
                <h4
                  style={{
                    margin: "0.45rem 0",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {exp.title}
                </h4>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--color-parchment)",
                    marginBottom: "0.85rem",
                  }}
                >
                  {exp.description}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.82rem",
                    fontStyle: "italic",
                    color: "var(--color-ash)",
                  }}
                >
                  “{exp.notes}”
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3.5rem", textAlign: "center" }}>
            <Link href="/tales" className="got-btn got-btn--crimson">
              <span>⚔ Explore All 16 Project Tales →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
