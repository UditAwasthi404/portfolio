"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  allProjects,
  type StanceType,
  type TaleCategory,
  type IslandRegion,
} from "@/lib/projects";
import { useTsushima } from "./TsushimaContext";
import { BatmanCaseFilesView } from "@/components/batman/BatmanSectionViews";
import { AxiomSystemsIndexView } from "@/components/axiom/AxiomSectionViews";

export default function TalesJournalView() {
  const { realm, playTaikoDrum, playKatanaSlash, summonGuidingWind } = useTsushima();

  const [selectedCategory, setSelectedCategory] = useState<TaleCategory | "all">("all");
  const [selectedRegion, setSelectedRegion] = useState<IslandRegion | "all">("all");
  const [selectedStance, setSelectedStance] = useState<StanceType | "all">("all");
  const [trackedSlug, setTrackedSlug] = useState<string>("zynon");

  const filteredProjects = useMemo(() => {
    return allProjects.filter((p) => {
      if (selectedCategory !== "all" && p.taleType !== selectedCategory) return false;
      if (selectedRegion !== "all" && p.region !== selectedRegion) return false;
      if (selectedStance !== "all" && p.stance !== selectedStance) return false;
      return true;
    });
  }, [selectedCategory, selectedRegion, selectedStance]);

  const trackedProject =
    allProjects.find((p) => p.slug === trackedSlug) || allProjects[0];

  if (realm === "axiom") {
    return <AxiomSystemsIndexView />;
  }

  if (realm === "batman") {
    return <BatmanCaseFilesView />;
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner">
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/tale-citadel.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "12%", right: "4%" }}
        >
          浮世草子
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            JOURNAL OF THE GHOST · 浮世草子 · {allProjects.length} TALES ON RECORD
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Tales of Tsushima
          </h1>
          <p className="got-lead">
            Every system built is recorded as a Tale in the Ghost’s Journal.
            Track any Tale to summon the Guiding Wind, or enter its dedicated
            scroll page to inspect its architecture, combat challenges, and
            forged stack.
          </p>
        </div>
      </section>

      {/* Currently Tracked Tale Spotlight (In-Game Journal Style) */}
      <section className="got-section">
        <div className="got-container">
          <div
            className="got-card"
            style={{
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              borderColor: "var(--color-gold)",
            }}
          >
            <div
              style={{
                minHeight: "360px",
                backgroundImage: `url(${trackedProject.bannerImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.9) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  left: "1.5rem",
                  padding: "0.35rem 0.85rem",
                  background: "var(--color-crimson)",
                  color: "#fff",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                ◈ TRACKED BY GUIDING WIND
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "1.75rem",
                  left: "1.75rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-jp)",
                    fontSize: "1.5rem",
                    color: "var(--color-gold)",
                  }}
                >
                  {trackedProject.japaneseTitle}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    letterSpacing: "0.18em",
                    color: "var(--color-parchment)",
                    textTransform: "uppercase",
                  }}
                >
                  {trackedProject.locationName} · {trackedProject.act}
                </div>
              </div>
            </div>

            <div style={{ padding: "clamp(2rem, 4vw, 3.5rem)" }}>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.22em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                ACTIVE JOURNAL ENTRY · {trackedProject.taleTypeLabel}
              </span>
              <h2
                style={{
                  margin: "0.5rem 0 0.75rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.9rem, 3.2vw, 2.75rem)",
                  color: "var(--color-washi)",
                }}
              >
                The Tale of {trackedProject.title}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.25rem",
                  color: "var(--color-gold)",
                  margin: "0 0 1.25rem",
                }}
              >
                {trackedProject.tagline}
              </p>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "0.95rem",
                  marginBottom: "1.75rem",
                }}
              >
                {trackedProject.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <Link
                  href={`/tales/${trackedProject.slug}`}
                  onClick={() => playTaikoDrum()}
                  className="got-btn got-btn--crimson"
                >
                  <span>⚔ Embark on Full Tale Page →</span>
                </Link>
                <button
                  type="button"
                  onClick={() => summonGuidingWind()}
                  className="got-btn"
                >
                  <span>༄ Pulse Guiding Wind</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Complete Grid of All 16 Tales */}
      <section className="got-section">
        <div className="got-container">
          {/* Filters */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "1.5rem",
              marginBottom: "3.5rem",
              paddingBottom: "2rem",
              borderBottom: "1px solid var(--color-line)",
            }}
          >
            {/* Tale Category Filter */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {(
                [
                  { id: "all", label: `All Tales (${allProjects.length})` },
                  { id: "mythic", label: "Mythic Tales · 伝承" },
                  { id: "sensei", label: "Sensei Tales · 師匠" },
                  { id: "tales", label: "Tales of Tsushima · 浮世" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playKatanaSlash();
                    setSelectedCategory(tab.id);
                  }}
                  className={`got-ctrl-btn ${
                    selectedCategory === tab.id ? "is-active" : ""
                  }`}
                  style={{ padding: "0.55rem 1.1rem", fontSize: "0.72rem" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Region & Stance Filters */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
              {(
                [
                  { id: "all", label: "All Acts" },
                  { id: "kamiagata", label: "Act III · Kamiagata" },
                  { id: "toyotama", label: "Act II · Toyotama" },
                  { id: "izuhara", label: "Act I · Izuhara" },
                ] as const
              ).map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setSelectedRegion(reg.id)}
                  className={`got-ctrl-btn ${
                    selectedRegion === reg.id ? "is-active" : ""
                  }`}
                  style={{ padding: "0.55rem 0.9rem", fontSize: "0.68rem" }}
                >
                  {reg.label}
                </button>
              ))}

              {(
                [
                  { id: "all", label: "All Stances" },
                  { id: "stone", label: "Stone" },
                  { id: "water", label: "Water" },
                  { id: "wind", label: "Wind" },
                  { id: "moon", label: "Moon" },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStance(st.id)}
                  className={`got-ctrl-btn ${
                    selectedStance === st.id ? "is-active" : ""
                  }`}
                  style={{ padding: "0.55rem 0.9rem", fontSize: "0.68rem" }}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Spacious 2-Column Scroll Roster */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(460px, 1fr))",
              gap: "2.75rem",
            }}
          >
            {filteredProjects.map((project, idx) => (
              <article
                key={project.slug}
                className="got-card"
                style={{
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  {/* Banner Header */}
                  <div
                    style={{
                      height: "230px",
                      backgroundImage: `url(${project.bannerImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      position: "relative",
                      borderBottom: "1px solid var(--color-line)",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(7,7,9,0.15) 0%, rgba(7,7,9,0.92) 100%)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: "1.25rem",
                        left: "1.5rem",
                        right: "1.5rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "0.68rem",
                          letterSpacing: "0.2em",
                          padding: "0.3rem 0.75rem",
                          background: "rgba(7,7,9,0.85)",
                          border: "1px solid var(--color-line-strong)",
                          color: "var(--color-gold)",
                          textTransform: "uppercase",
                        }}
                      >
                        TALE {String(idx + 1).padStart(2, "0")} · {project.taleTypeLabel}
                      </span>
                      <span className={`stance-pill stance-pill--${project.stance}`}>
                        {project.stance} Stance
                      </span>
                    </div>

                    <div
                      style={{
                        position: "absolute",
                        bottom: "1.1rem",
                        left: "1.5rem",
                        right: "1.5rem",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                      }}
                    >
                      <div>
                        <span
                          style={{
                            fontFamily: "var(--font-jp)",
                            fontSize: "1.1rem",
                            color: "var(--color-crimson)",
                            display: "block",
                          }}
                        >
                          {project.japaneseTitle}
                        </span>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            letterSpacing: "0.16em",
                            color: "var(--color-parchment)",
                            textTransform: "uppercase",
                          }}
                        >
                          {project.act} · {project.locationName}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "0.72rem",
                          color: "var(--color-gold)",
                        }}
                      >
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div style={{ padding: "2.25rem" }}>
                    <h3
                      style={{
                        margin: "0 0 0.65rem",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.75rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.2rem",
                        color: "var(--color-gold)",
                        margin: "0 0 1rem",
                      }}
                    >
                      {project.tagline}
                    </p>

                    <p
                      style={{
                        color: "var(--color-parchment)",
                        fontSize: "0.94rem",
                        marginBottom: "1.5rem",
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Reward Preview */}
                    <div
                      style={{
                        padding: "0.85rem 1.1rem",
                        borderLeft: "2px solid var(--color-gold)",
                        background: "rgba(226, 184, 87, 0.05)",
                        marginBottom: "1.5rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      <strong style={{ color: "var(--color-gold)" }}>
                        REWARD ({project.reward.type}):
                      </strong>{" "}
                      <span style={{ color: "var(--color-washi)" }}>
                        {project.reward.name} ({project.reward.japanese})
                      </span>
                    </div>

                    {/* Stack Tags */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                      }}
                    >
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          style={{
                            fontSize: "0.72rem",
                            padding: "0.22rem 0.6rem",
                            border: "1px solid var(--color-line)",
                            color: "var(--color-parchment)",
                          }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div
                  style={{
                    padding: "1.25rem 2.25rem",
                    borderTop: "1px solid var(--color-line)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                    background: "rgba(5,5,7,0.5)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setTrackedSlug(project.slug);
                      summonGuidingWind();
                    }}
                    className="got-ctrl-btn"
                    style={{ padding: "0.5rem 0.9rem" }}
                  >
                    {trackedSlug === project.slug
                      ? "◈ Tracked by Wind"
                      : "༄ Track Tale"}
                  </button>

                  <Link
                    href={`/tales/${project.slug}`}
                    onClick={() => playTaikoDrum()}
                    className="got-btn got-btn--crimson"
                    style={{ padding: "0.6rem 1.25rem", fontSize: "0.72rem" }}
                  >
                    <span>Open Dedicated Page →</span>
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
