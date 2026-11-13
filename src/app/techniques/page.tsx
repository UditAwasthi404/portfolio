"use client";

import React, { useState } from "react";
import Link from "next/link";
import { fourStances } from "@/lib/tsushima-lore";
import { getProjectsByStance, type StanceType } from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import { BatmanTechniquesView } from "@/components/batman/BatmanSectionViews";
import { AxiomTechniquesView } from "@/components/axiom/AxiomSectionViews";

export default function TechniquesPage() {
  const { realm, playKatanaSlash, playTaikoDrum } = useTsushima();
  const [activeStanceId, setActiveStanceId] = useState<StanceType>("stone");

  if (realm === "axiom") {
    return <AxiomTechniquesView />;
  }

  if (realm === "batman") {
    return <BatmanTechniquesView />;
  }

  const activeStance =
    fourStances.find((s) => s.id === activeStanceId) || fourStances[0];
  const stanceProjects = getProjectsByStance(activeStanceId);

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "65dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: `url(${activeStance.banner})` }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          {activeStance.japanese}
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            SAMURAI & GHOST TECHNIQUES · 技と四つの型 · SKILL TREES
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            The Four Combat Stances
          </h1>
          <p className="got-lead">
            In Ghost of Tsushima, a samurai adapts his stance to break the
            enemy’s defense. In software engineering, each stance represents a
            mastered pillar of architecture: Stone (Systems & Rust), Water
            (Streams & Microservices), Wind (Full-Stack & 3D), and Moon (AI &
            Autonomous Reliability).
          </p>
        </div>
      </section>

      {/* Interactive Stance Switcher */}
      <section className="got-section">
        <div className="got-container">
          {/* Stance Selector Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
              marginBottom: "4.5rem",
            }}
          >
            {fourStances.map((st) => {
              const selected = st.id === activeStanceId;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    playKatanaSlash();
                    setActiveStanceId(st.id);
                  }}
                  className="got-card"
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    borderColor: selected ? st.accent : "var(--color-line)",
                    boxShadow: selected
                      ? `0 0 35px ${st.accent}33`
                      : undefined,
                  }}
                >
                  <span className="got-card__corner">{st.japanese}</span>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.22em",
                      color: st.accent,
                      textTransform: "uppercase",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {st.romaji} · {selected ? "ACTIVE STANCE" : "SELECT STANCE"}
                  </div>
                  <h3
                    style={{
                      margin: "0 0 0.4rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.6rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {st.name}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.88rem",
                      color: "var(--color-parchment)",
                    }}
                  >
                    {st.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stance Deep Skill Tree */}
          <div
            className="got-card"
            style={{
              borderColor: activeStance.accent,
              marginBottom: "4.5rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "2rem",
                paddingBottom: "2.5rem",
                borderBottom: "1px solid var(--color-line)",
                marginBottom: "3rem",
              }}
            >
              <div style={{ maxWidth: "760px" }}>
                <p
                  style={{
                    margin: "0 0 0.5rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.76rem",
                    letterSpacing: "0.25em",
                    color: activeStance.accent,
                    textTransform: "uppercase",
                  }}
                >
                  {activeStance.japanese} · {activeStance.romaji} ·{" "}
                  {activeStance.counterTarget}
                </p>
                <h2 className="got-title-lg" style={{ marginBottom: "1rem" }}>
                  {activeStance.name} — {activeStance.subtitle}
                </h2>
                <p className="got-lead">{activeStance.philosophy}</p>
              </div>

              <div
                style={{
                  padding: "1.25rem 1.75rem",
                  border: `1px solid ${activeStance.accent}`,
                  background: "rgba(7, 7, 9, 0.8)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-jp)",
                    fontSize: "2.4rem",
                    color: activeStance.accent,
                  }}
                >
                  {activeStance.japanese}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.2em",
                    color: "var(--color-gold)",
                  }}
                >
                  ALL TECHNIQUES UNLOCKED
                </div>
              </div>
            </div>

            {/* Skill Tree Nodes */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
                gap: "2rem",
              }}
            >
              {activeStance.techniques.map((tech, idx) => (
                <div
                  key={tech.name}
                  style={{
                    padding: "2rem",
                    border: "1px solid var(--color-line-strong)",
                    background: "rgba(7, 7, 9, 0.72)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.2em",
                        color: activeStance.accent,
                      }}
                    >
                      TECHNIQUE 0{idx + 1} · {tech.mastery}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-jp)",
                        fontSize: "0.95rem",
                        color: "var(--color-gold)",
                      }}
                    >
                      {tech.japanese}
                    </span>
                  </div>

                  <h3
                    style={{
                      margin: "0 0 0.75rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {tech.name}
                  </h3>

                  <p
                    style={{
                      color: "var(--color-parchment)",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      marginBottom: "1.5rem",
                    }}
                  >
                    {tech.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.45rem",
                    }}
                  >
                    {tech.tools.map((tool) => (
                      <span
                        key={tool}
                        style={{
                          padding: "0.25rem 0.65rem",
                          border: `1px solid ${activeStance.accent}66`,
                          fontSize: "0.74rem",
                          color: "var(--color-washi)",
                          background: "rgba(255,255,255,0.03)",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Strongholds Forged Using This Stance */}
          <div>
            <p className="got-eyebrow">
              PROVEN IN BATTLE · 実戦記録 · {activeStance.name.toUpperCase()}
            </p>
            <h3 className="got-title-lg" style={{ marginBottom: "2.5rem" }}>
              Tales Liberated with {activeStance.name} ({stanceProjects.length})
            </h3>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                gap: "2rem",
              }}
            >
              {stanceProjects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/tales/${p.slug}`}
                  onClick={() => playTaikoDrum()}
                  className="got-card"
                >
                  <span className="got-card__corner">{p.japaneseTitle.split("・")[0]}</span>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {p.taleTypeLabel} · {p.act}
                  </div>
                  <h4
                    style={{
                      margin: "0 0 0.5rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {p.title}
                  </h4>
                  <p
                    style={{
                      margin: "0 0 1.25rem",
                      color: "var(--color-parchment)",
                      fontSize: "0.94rem",
                    }}
                  >
                    {p.tagline}
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.74rem",
                      letterSpacing: "0.18em",
                      color: activeStance.accent,
                      textTransform: "uppercase",
                    }}
                  >
                    Open Tale Scroll →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
