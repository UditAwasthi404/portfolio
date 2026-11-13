"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { type EnrichedProject } from "@/lib/projects";
import { useTsushima } from "./TsushimaContext";

const BatmanProjectDetail = dynamic(
  () => import("@/components/batman/BatmanProjectDetail"),
  { ssr: false }
);

const AxiomProjectDetail = dynamic(
  () => import("@/components/axiom/AxiomProjectDetail"),
  { ssr: false }
);

interface TaleScrollDetailProps {
  project: EnrichedProject;
  prev: EnrichedProject;
  next: EnrichedProject;
}

export default function TaleScrollDetail({
  project,
  prev,
  next,
}: TaleScrollDetailProps) {
  const {
    realm,
    playTaikoDrum,
    playKatanaSlash,
    summonGuidingWind,
    kurosawaMode,
    toggleKurosawa,
  } = useTsushima();

  const [showTitleCard, setShowTitleCard] = useState(true);
  const [completedObjectives, setCompletedObjectives] = useState<number[]>(
    project.objectives.map((_, i) => i)
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTitleCard(false);
    }, 1850);
    return () => clearTimeout(timer);
  }, [project.slug]);

  if (realm === "axiom") {
    return <AxiomProjectDetail project={project} />;
  }

  if (realm === "batman") {
    return <BatmanProjectDetail project={project} />;
  }

  const toggleObjective = (idx: number) => {
    playKatanaSlash();
    setCompletedObjectives((prevList) =>
      prevList.includes(idx)
        ? prevList.filter((i) => i !== idx)
        : [...prevList, idx]
    );
  };

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════════════
          CINEMATIC GHOST OF TSUSHIMA QUEST START OVERLAY (AUTO-FADES OR DISMISS)
      ═══════════════════════════════════════════════════════════════════ */}
      {showTitleCard && (
        <div
          onClick={() => setShowTitleCard(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 120,
            background: "rgba(5, 5, 7, 0.92)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "2rem",
            cursor: "pointer",
            animation: "fadeIn 0.35s ease",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.78rem",
              letterSpacing: "0.35em",
              color: "var(--color-gold)",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {project.taleTypeLabel} · {project.act}
          </p>
          <p
            style={{
              fontFamily: "var(--font-jp)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.75rem)",
              color: "var(--color-crimson)",
              letterSpacing: "0.28em",
              margin: "0 0 1rem",
            }}
          >
            {project.japaneseTitle}
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.4rem, 6vw, 4.8rem)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-washi)",
              margin: "0 0 1.25rem",
            }}
          >
            The Tale of {project.title}
          </h2>
          <div
            style={{
              width: "240px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, var(--color-crimson), var(--color-gold), transparent)",
              marginBottom: "1.25rem",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "1.3rem",
              color: "var(--color-parchment)",
              maxWidth: "560px",
            }}
          >
            “{project.tagline}”
          </p>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1: MONUMENTAL TALE HERO BANNER
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        className="got-hero-banner"
        style={{ minHeight: "82dvh", paddingTop: "6rem" }}
      >
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: `url(${project.bannerImage})` }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%", opacity: 0.9 }}
        >
          {project.japaneseTitle.split("・")[0]}
        </div>

        <div className="got-hero-banner__content">
          {/* Top Breadcrumb & Controls */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "3rem",
            }}
          >
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              <Link
                href="/tales"
                className="got-ctrl-btn"
                style={{ padding: "0.45rem 0.95rem" }}
              >
                ← Journal (All Tales)
              </Link>
              <Link
                href="/map"
                className="got-ctrl-btn"
                style={{ padding: "0.45rem 0.95rem" }}
              >
                ◈ View on Island Map ({project.act.split("·")[1]?.trim()})
              </Link>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => {
                  playTaikoDrum();
                  setShowTitleCard(true);
                }}
                className="got-ctrl-btn"
              >
                ⚔ Replay Tale Title Card
              </button>
              <button
                type="button"
                onClick={() => summonGuidingWind()}
                className="got-ctrl-btn"
              >
                ༄ Summon Wind
              </button>
              <button
                type="button"
                onClick={toggleKurosawa}
                className="got-ctrl-btn"
              >
                {kurosawaMode ? "◉ Kurosawa: ON" : "◐ Kurosawa Mode"}
              </button>
            </div>
          </div>

          <p className="got-eyebrow">
            {project.taleTypeLabel} · {project.act} · {project.year}
          </p>

          <p
            style={{
              fontFamily: "var(--font-jp)",
              fontSize: "clamp(1.3rem, 2.4vw, 2rem)",
              color: "var(--color-crimson)",
              letterSpacing: "0.24em",
              margin: "0 0 0.75rem",
            }}
          >
            {project.japaneseTitle} ({project.romaji})
          </p>

          <h1 className="got-title-xl" style={{ marginBottom: "1.5rem" }}>
            {project.title}
          </h1>

          <p className="got-lead" style={{ marginBottom: "2.5rem" }}>
            {project.tagline}
          </p>

          {/* Stance, Status, and Reward Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "3.5rem",
            }}
          >
            <span className={`stance-pill stance-pill--${project.stance}`}>
              ⚔ {project.stanceLabel}
            </span>
            <span className="stance-pill">
              ◈ Stronghold: {project.locationName}
            </span>
            <span className="stance-pill" style={{ color: "var(--color-gold)" }}>
              ★ Status: {project.status.toUpperCase()}
            </span>
            <span className="stance-pill">
              ❖ Category: {project.category.toUpperCase()}
            </span>
          </div>

          {/* 4 Monumental Metric Pillars */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1.5rem",
              paddingTop: "2.5rem",
              borderTop: "1px solid var(--color-line-strong)",
            }}
          >
            {project.metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  padding: "1.25rem 1.5rem",
                  background: "rgba(13, 13, 17, 0.78)",
                  border: "1px solid var(--color-line)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-ash)",
                    marginBottom: "0.35rem",
                  }}
                >
                  {m.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.95rem",
                    fontWeight: 800,
                    color: "var(--color-gold)",
                    marginBottom: "0.2rem",
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--color-parchment)",
                  }}
                >
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2: THE NARRATIVE SCROLL — OVERVIEW & SACRED HAIKU
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "4.5rem",
              alignItems: "center",
            }}
          >
            <div>
              <p className="got-eyebrow">CHAPTER I · 序章 · THE LEGEND</p>
              <h2 className="got-title-lg" style={{ marginBottom: "1.75rem" }}>
                Chronicle of {project.title}
              </h2>
              <p
                style={{
                  fontSize: "1.15rem",
                  lineHeight: 1.85,
                  color: "var(--color-washi)",
                  marginBottom: "2rem",
                }}
              >
                {project.description}
              </p>

              {/* Sacred Haiku Reflection */}
              <div className="got-haiku-card">
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-display)",
                    fontStyle: "normal",
                    fontSize: "0.68rem",
                    letterSpacing: "0.24em",
                    color: "var(--color-gold)",
                    textTransform: "uppercase",
                    marginBottom: "0.75rem",
                  }}
                >
                  HAIKU OF {project.title.toUpperCase()} · 俳句
                </span>
                <div>{project.haiku[0]}</div>
                <div>{project.haiku[1]}</div>
                <div>{project.haiku[2]}</div>
              </div>
            </div>

            {/* Physical Artifact / Tome & Reward Box */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div className="got-card" style={{ borderColor: "var(--color-gold)" }}>
                <span className="got-card__corner">褒美</span>
                <p
                  style={{
                    margin: "0 0 0.4rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.24em",
                    color: "var(--color-crimson)",
                    textTransform: "uppercase",
                  }}
                >
                  MYTHIC REWARD UNLOCKED · {project.reward.type}
                </p>
                <h3
                  style={{
                    margin: "0 0 0.35rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.75rem",
                    color: "var(--color-gold)",
                  }}
                >
                  {project.reward.name}
                </h3>
                <p
                  style={{
                    margin: "0 0 1rem",
                    fontFamily: "var(--font-jp)",
                    fontSize: "1.1rem",
                    color: "var(--color-parchment)",
                  }}
                >
                  {project.reward.japanese}
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "1rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {project.reward.effect}
                </p>
              </div>

              {/* Archival Volume Artifact Preview */}
              <div
                className="got-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  gap: "1.75rem",
                  alignItems: "center",
                }}
              >
                <img
                  src={project.bookImage}
                  alt={`${project.title} Tome`}
                  style={{
                    width: "140px",
                    height: "140px",
                    objectFit: "cover",
                    border: "1px solid var(--color-line-strong)",
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                      marginBottom: "0.35rem",
                    }}
                  >
                    ARCHIVAL ARTIFACT RECORD
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.15rem",
                      color: "var(--color-washi)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    Canonical Source Path
                  </div>
                  <code
                    style={{
                      display: "block",
                      fontSize: "0.78rem",
                      color: "var(--color-parchment)",
                      background: "rgba(0,0,0,0.45)",
                      padding: "0.45rem 0.7rem",
                      border: "1px solid var(--color-line)",
                      wordBreak: "break-all",
                    }}
                  >
                    {project.canonicalPath}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3: THE THREE PILLARS — MISSION, THREAT & SOLUTION
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">CHAPTER II · 戦略 · BATTLE DOCTRINE</p>
            <h2 className="got-title-lg">
              The Oath, The Threat & The Ghost’s Strike
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2.5rem",
            }}
          >
            {/* Mission */}
            <div className="got-card">
              <span className="got-card__corner">使命</span>
              <p
                style={{
                  margin: "0 0 0.6rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.74rem",
                  letterSpacing: "0.24em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                01 · THE SAMURAI OATH (MISSION)
              </p>
              <h3
                style={{
                  margin: "0 0 1.25rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.45rem",
                  color: "var(--color-washi)",
                }}
              >
                Why This Stronghold Was Built
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "1.02rem",
                  lineHeight: 1.8,
                  color: "var(--color-parchment)",
                }}
              >
                {project.mission}
              </p>
            </div>

            {/* Problem */}
            <div
              className="got-card"
              style={{ borderColor: "var(--color-crimson-line)" }}
            >
              <span className="got-card__corner">脅威</span>
              <p
                style={{
                  margin: "0 0 0.6rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.74rem",
                  letterSpacing: "0.24em",
                  color: "var(--color-crimson)",
                  textTransform: "uppercase",
                }}
              >
                02 · THE MONGOL THREAT (PROBLEM)
              </p>
              <h3
                style={{
                  margin: "0 0 1.25rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.45rem",
                  color: "var(--color-washi)",
                }}
              >
                What Stood in the Way
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "1.02rem",
                  lineHeight: 1.8,
                  color: "var(--color-parchment)",
                }}
              >
                {project.problem}
              </p>
            </div>

            {/* Solution */}
            <div className="got-card">
              <span className="got-card__corner">解放</span>
              <p
                style={{
                  margin: "0 0 0.6rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.74rem",
                  letterSpacing: "0.24em",
                  color: "var(--color-jade)",
                  textTransform: "uppercase",
                }}
              >
                03 · WAY OF THE GHOST (SOLUTION)
              </p>
              <h3
                style={{
                  margin: "0 0 1.25rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.45rem",
                  color: "var(--color-washi)",
                }}
              >
                How the System Triumphs
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "1.02rem",
                  lineHeight: 1.8,
                  color: "var(--color-parchment)",
                }}
              >
                {project.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4: WAR COUNCIL BLUEPRINT — LAYERED SYSTEM ARCHITECTURE
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div
          className="got-kanji-watermark"
          style={{ top: "5rem", left: "2%" }}
        >
          構造図
        </div>

        <div className="got-container">
          <div style={{ marginBottom: "4rem" }}>
            <p className="got-eyebrow">CHAPTER III · 陣形 · SYSTEM ARCHITECTURE</p>
            <h2 className="got-title-lg" style={{ marginBottom: "1rem" }}>
              Fortress Blueprint & Tactical Layers
            </h2>
            <p className="got-lead">{project.architecture}</p>
          </div>

          {/* Interactive Layered Fortress Stack */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              marginBottom: "3.5rem",
            }}
          >
            {project.systemLayers.map((layer, index) => (
              <div
                key={layer.layer}
                className="got-card"
                style={{
                  display: "grid",
                  gridTemplateColumns: "90px 1fr 1.4fr",
                  gap: "2rem",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.2rem",
                    fontWeight: 800,
                    color: "var(--color-gold)",
                    textAlign: "center",
                    borderRight: "1px solid var(--color-line)",
                    paddingRight: "1rem",
                  }}
                >
                  0{index + 1}
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-crimson)",
                      textTransform: "uppercase",
                      display: "block",
                      marginBottom: "0.25rem",
                    }}
                  >
                    ARCHITECTURAL TIER
                  </span>
                  <h3
                    style={{
                      margin: "0 0 0.35rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.3rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {layer.layer}
                  </h3>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.1rem",
                      color: "var(--color-gold)",
                    }}
                  >
                    {layer.role}
                  </div>
                </div>
                <p
                  style={{
                    margin: 0,
                    color: "var(--color-parchment)",
                    fontSize: "0.98rem",
                    lineHeight: 1.7,
                  }}
                >
                  {layer.details}
                </p>
              </div>
            ))}
          </div>

          {/* Applications / Services Deployed in this Stronghold */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2rem",
            }}
          >
            <div className="got-card">
              <h3
                style={{
                  margin: "0 0 1rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.1rem",
                  letterSpacing: "0.15em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                Deployed Services & Surfaces ({project.apps.length})
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                {project.apps.map((app) => (
                  <span
                    key={app}
                    style={{
                      padding: "0.45rem 0.95rem",
                      border: "1px solid var(--color-gold)",
                      background: "rgba(226, 184, 87, 0.08)",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.76rem",
                      letterSpacing: "0.14em",
                      color: "var(--color-washi)",
                      textTransform: "uppercase",
                    }}
                  >
                    ◈ {app}
                  </span>
                ))}
              </div>
            </div>

            {project.relatedRepos.length > 0 && (
              <div className="got-card">
                <h3
                  style={{
                    margin: "0 0 1rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.1rem",
                    letterSpacing: "0.15em",
                    color: "var(--color-crimson)",
                    textTransform: "uppercase",
                  }}
                >
                  Allied & Precursor Strongholds ({project.relatedRepos.length})
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                  }}
                >
                  {project.relatedRepos.map((repo) => (
                    <li
                      key={repo}
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--color-parchment)",
                        fontFamily: "monospace",
                      }}
                    >
                      ⚔ {repo}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 5: QUEST OBJECTIVES, COMBAT CHALLENGES & FORGED ARSENAL
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
              gap: "3rem",
              marginBottom: "4rem",
            }}
          >
            {/* Interactive Quest Objectives */}
            <div className="got-card">
              <span className="got-card__corner">任務</span>
              <p className="got-eyebrow">TALE OBJECTIVES · 達成項目</p>
              <h3
                style={{
                  margin: "0 0 1.5rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  color: "var(--color-washi)",
                }}
              >
                Liberation Checkpoints
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {project.objectives.map((obj, idx) => {
                  const done = completedObjectives.includes(idx);
                  return (
                    <button
                      key={obj}
                      type="button"
                      onClick={() => toggleObjective(idx)}
                      style={{
                        textAlign: "left",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "1rem",
                        padding: "1rem 1.25rem",
                        background: done
                          ? "rgba(226, 184, 87, 0.07)"
                          : "rgba(255, 255, 255, 0.02)",
                        border: `1px solid ${
                          done ? "var(--color-gold)" : "var(--color-line)"
                        }`,
                        color: "var(--color-washi)",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        style={{
                          color: done ? "var(--color-gold)" : "var(--color-ash)",
                          fontFamily: "var(--font-display)",
                          fontWeight: 800,
                        }}
                      >
                        {done ? "◆" : "◇"}
                      </span>
                      <span style={{ fontSize: "0.95rem", lineHeight: 1.6 }}>
                        {obj}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Combat & Engineering Challenges */}
            <div className="got-card">
              <span className="got-card__corner">試練</span>
              <p className="got-eyebrow">CRUCIBLE TRIALS · 試練</p>
              <h3
                style={{
                  margin: "0 0 1.5rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.6rem",
                  color: "var(--color-washi)",
                }}
              >
                Hard Engineering Problems Overcome
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.15rem",
                }}
              >
                {project.combatChallenges.map((ch, idx) => (
                  <div
                    key={ch}
                    style={{
                      padding: "1.1rem 1.35rem",
                      borderLeft: "3px solid var(--color-crimson)",
                      background: "rgba(200, 40, 41, 0.06)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.68rem",
                        letterSpacing: "0.2em",
                        color: "var(--color-crimson)",
                        marginBottom: "0.3rem",
                      }}
                    >
                      TRIAL 0{idx + 1}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        color: "var(--color-parchment)",
                        fontSize: "0.95rem",
                        lineHeight: 1.65,
                      }}
                    >
                      {ch}
                    </p>
                  </div>
                ))}

                {project.highlights.map((hl) => (
                  <div
                    key={hl}
                    style={{
                      padding: "0.85rem 1.25rem",
                      borderLeft: "2px solid var(--color-gold)",
                      background: "rgba(255,255,255,0.02)",
                      fontSize: "0.92rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    ★ {hl}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Equipped Weapons & Charms (Technology Stack) */}
          <div className="got-card">
            <p className="got-eyebrow">EQUIPPED ARSENAL · 武器と護符</p>
            <h3
              style={{
                margin: "0 0 1.5rem",
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                color: "var(--color-washi)",
              }}
            >
              Weapons & Sacred Charms Forged into {project.title}
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
                gap: "1rem",
              }}
            >
              {project.stack.map((tech, i) => (
                <div
                  key={tech}
                  style={{
                    padding: "1.1rem 1.25rem",
                    border: "1px solid var(--color-line-strong)",
                    background: "rgba(7, 7, 9, 0.75)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.64rem",
                      letterSpacing: "0.18em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                    }}
                  >
                    CHARM 0{i + 1}
                  </span>
                  <strong
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.05rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {tech}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 6: PREVIOUS & NEXT TALE SCROLL NAVIGATION
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2.5rem",
            }}
          >
            <Link
              href={`/tales/${prev.slug}`}
              onClick={() => playTaikoDrum()}
              className="got-card"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(7,7,9,0.92), rgba(7,7,9,0.75)), url(${prev.bannerImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.22em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                ← PREVIOUS TALE SCROLL
              </span>
              <h4
                style={{
                  margin: "0.6rem 0 0.35rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  color: "var(--color-washi)",
                }}
              >
                {prev.title}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  color: "var(--color-parchment)",
                }}
              >
                {prev.tagline}
              </p>
            </Link>

            <Link
              href={`/tales/${next.slug}`}
              onClick={() => playTaikoDrum()}
              className="got-card"
              style={{
                textAlign: "right",
                backgroundImage: `linear-gradient(270deg, rgba(7,7,9,0.92), rgba(7,7,9,0.75)), url(${next.bannerImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.22em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                NEXT TALE SCROLL →
              </span>
              <h4
                style={{
                  margin: "0.6rem 0 0.35rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  color: "var(--color-washi)",
                }}
              >
                {next.title}
              </h4>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.1rem",
                  color: "var(--color-parchment)",
                }}
              >
                {next.tagline}
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
