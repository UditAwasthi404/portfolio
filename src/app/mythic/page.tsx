"use client";

import React from "react";
import Link from "next/link";
import { getMythicProjects } from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import { BatmanMythicView } from "@/components/batman/BatmanSectionViews";
import { AxiomProofsView } from "@/components/axiom/AxiomSectionViews";

export default function MythicTalesPage() {
  const { realm, playTaikoDrum, summonGuidingWind } = useTsushima();
  const mythicTales = getMythicProjects();

  if (realm === "axiom") {
    return <AxiomProofsView />;
  }

  if (realm === "batman") {
    return <BatmanMythicView />;
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "68dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/tale-observatory.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          伝承の巻
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            SONGS OF YAMATO THE MUSICIAN · 伝承 · MYTHIC TALES
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Mythic Tales of the Ghost
          </h1>
          <p className="got-lead">
            “Listen closely, my friends, to the legends of the Ghost Architect…”
            In Ghost of Tsushima, Mythic Tales recount extraordinary feats of
            arms through animated sumi-e ink scrolls. These five systems are the
            crown jewels of the island.
          </p>
        </div>
      </section>

      {/* Full-Width Sumi-e Scrolls for Each Mythic Tale */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ display: "flex", flexDirection: "column", gap: "6rem" }}>
            {mythicTales.map((project, idx) => (
              <article
                key={project.slug}
                className="got-card"
                style={{
                  padding: 0,
                  borderColor: "var(--color-gold)",
                  overflow: "hidden",
                }}
              >
                {/* Wide Ink-Wash Mural Banner */}
                <div
                  style={{
                    height: "420px",
                    backgroundImage: `url(${project.bannerImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    borderBottom: "1px solid var(--color-line-strong)",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.45) 50%, rgba(7,7,9,0.96) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: "2rem",
                      left: "2.5rem",
                      right: "2.5rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "1rem",
                    }}
                  >
                    <span
                      style={{
                        padding: "0.45rem 1rem",
                        background: "var(--color-crimson)",
                        color: "#fff",
                        fontFamily: "var(--font-display)",
                        fontSize: "0.72rem",
                        letterSpacing: "0.24em",
                        textTransform: "uppercase",
                      }}
                    >
                      MYTHIC TALE 0{idx + 1} · {project.act}
                    </span>
                    <span className={`stance-pill stance-pill--${project.stance}`}>
                      ⚔ {project.stanceLabel}
                    </span>
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      bottom: "2.25rem",
                      left: "2.5rem",
                      right: "2.5rem",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-jp)",
                        fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)",
                        color: "var(--color-gold)",
                        margin: "0 0 0.4rem",
                        letterSpacing: "0.24em",
                      }}
                    >
                      {project.japaneseTitle} ({project.romaji})
                    </p>
                    <h2
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
                        color: "var(--color-washi)",
                      }}
                    >
                      The Undying Legend of {project.title}
                    </h2>
                  </div>
                </div>

                {/* Body Content */}
                <div style={{ padding: "clamp(2.25rem, 4.5vw, 4rem)" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(340px, 1fr))",
                      gap: "3.5rem",
                      marginBottom: "3rem",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "1.45rem",
                          color: "var(--color-gold)",
                          margin: "0 0 1.25rem",
                          lineHeight: 1.5,
                        }}
                      >
                        {project.tagline}
                      </p>
                      <p
                        style={{
                          color: "var(--color-washi)",
                          fontSize: "1.02rem",
                          lineHeight: 1.8,
                          marginBottom: "1.75rem",
                        }}
                      >
                        {project.description}
                      </p>

                      <div className="got-haiku-card">
                        <div>{project.haiku[0]}</div>
                        <div>{project.haiku[1]}</div>
                        <div>{project.haiku[2]}</div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "1.5rem",
                      }}
                    >
                      <div
                        style={{
                          padding: "1.75rem",
                          border: "1px solid var(--color-gold)",
                          background: "rgba(226, 184, 87, 0.06)",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "0.72rem",
                            letterSpacing: "0.22em",
                            color: "var(--color-gold)",
                            marginBottom: "0.4rem",
                          }}
                        >
                          MYTHIC REWARD · {project.reward.type}
                        </div>
                        <h3
                          style={{
                            margin: "0 0 0.35rem",
                            fontFamily: "var(--font-display)",
                            fontSize: "1.5rem",
                            color: "var(--color-washi)",
                          }}
                        >
                          {project.reward.name} ({project.reward.japanese})
                        </h3>
                        <p
                          style={{
                            margin: 0,
                            color: "var(--color-parchment)",
                            fontSize: "0.95rem",
                          }}
                        >
                          {project.reward.effect}
                        </p>
                      </div>

                      <div>
                        <h4
                          style={{
                            margin: "0 0 0.85rem",
                            fontFamily: "var(--font-display)",
                            fontSize: "0.8rem",
                            letterSpacing: "0.2em",
                            color: "var(--color-crimson)",
                            textTransform: "uppercase",
                          }}
                        >
                          Key Architectural Feats
                        </h4>
                        <ul
                          style={{
                            listStyle: "none",
                            padding: 0,
                            margin: 0,
                            display: "flex",
                            flexDirection: "column",
                            gap: "0.65rem",
                          }}
                        >
                          {project.objectives.map((obj) => (
                            <li
                              key={obj}
                              style={{
                                paddingLeft: "1rem",
                                borderLeft: "2px solid var(--color-gold)",
                                fontSize: "0.92rem",
                                color: "var(--color-parchment)",
                              }}
                            >
                              {obj}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div
                    style={{
                      paddingTop: "2rem",
                      borderTop: "1px solid var(--color-line)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "1.25rem",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.45rem",
                      }}
                    >
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          style={{
                            padding: "0.28rem 0.7rem",
                            border: "1px solid var(--color-line-strong)",
                            fontSize: "0.75rem",
                            color: "var(--color-washi)",
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button
                        type="button"
                        onClick={() => summonGuidingWind()}
                        className="got-btn"
                      >
                        <span>༄ Track with Wind</span>
                      </button>
                      <Link
                        href={`/tales/${project.slug}`}
                        onClick={() => playTaikoDrum()}
                        className="got-btn got-btn--crimson"
                      >
                        <span>⚔ Enter Full Mythic Scroll →</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
