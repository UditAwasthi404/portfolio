"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  allProjects,
  getProjectsByRegion,
  type EnrichedProject,
  type IslandRegion,
} from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import { BatmanMapView } from "@/components/batman/BatmanSectionViews";
import { AxiomTopologyMapView } from "@/components/axiom/AxiomSectionViews";

const REGIONS: {
  id: IslandRegion;
  act: string;
  name: string;
  japanese: string;
  climate: string;
  focus: string;
  description: string;
}[] = [
  {
    id: "kamiagata",
    act: "Act III",
    name: "Kamiagata",
    japanese: "第三幕 ・ 上県",
    climate: "The Frozen North & Citadel Peaks",
    focus: "Flagship Mythic Platforms, Autonomous AI & Rust Storage Engines",
    description:
      "The northernmost province of the island, where only the most battle-tested systems survive: Zynon's cross-platform social monorepo, LiveScope's autonomous incident observability, Kairos's semantic recall, and TinyRedis's raw Rust storage engine.",
  },
  {
    id: "toyotama",
    act: "Act II",
    name: "Toyotama",
    japanese: "第二幕 ・ 豊玉",
    climate: "The Central Wetlands & Golden Forests",
    focus: "Sensei Tales, Distributed Microservices, ML Ranking & 3D Realms",
    description:
      "The heartland of Tsushima, home to event-driven multiplayer architectures (UNO), two-stage ML recommendation pipelines (FeedRankAI), multilingual RAG (PGRKAM AI), clean security engines (Modular Auth), and spatial 3D experiences (Pylotix, Border Sentinel 3D, VibeCode).",
  },
  {
    id: "izuhara",
    act: "Act I",
    name: "Izuhara",
    japanese: "第一幕 ・ 厳原",
    climate: "The Southern Coast & First Dojos",
    focus: "Foundational Tales, Desktop IPC, Offline Media & Distributed Queues",
    description:
      "Where the Ghost's journey began — forging desktop suites (SkillTracker, Notelyte, TODO Desktop), offline media pipelines (Spotify Clone), full-stack Q&A communities (Stack Overflow Clone), video APIs (YouTube Clone), and distributed Redis worker queues (KazeQueue).",
  },
];

export default function IslandMapPage() {
  const { realm, summonGuidingWind, playTaikoDrum, playKatanaSlash } = useTsushima();
  const [selectedProject, setSelectedProject] = useState<EnrichedProject>(
    allProjects[0]
  );
  const [activeRegionFilter, setActiveRegionFilter] = useState<
    IslandRegion | "all"
  >("all");

  if (realm === "axiom") {
    return <AxiomTopologyMapView />;
  }

  if (realm === "batman") {
    return <BatmanMapView />;
  }

  const visibleMarkers =
    activeRegionFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.region === activeRegionFilter);

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "62dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/map-tsushima.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          対馬全図
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            CARTOGRAPHY OF THE GHOST · 対馬全図 · 100% LIBERATED
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Island of Tsushima Map
          </h1>
          <p className="got-lead">
            Survey all three provinces — Izuhara, Toyotama, and Kamiagata.
            Select any stronghold pin on the war map to inspect its garrison,
            set the Guiding Wind, or Fast Travel directly to its dedicated
            project page.
          </p>
        </div>
      </section>

      {/* Interactive Cartographic War Map + Stronghold Dossier */}
      <section className="got-section">
        <div className="got-container">
          {/* Region Filter Tabs */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              {(
                [
                  { id: "all", label: `Entire Island (${allProjects.length} Strongholds)` },
                  { id: "kamiagata", label: "Act III · Kamiagata (North)" },
                  { id: "toyotama", label: "Act II · Toyotama (Central)" },
                  { id: "izuhara", label: "Act I · Izuhara (South)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playKatanaSlash();
                    setActiveRegionFilter(tab.id);
                  }}
                  className={`got-ctrl-btn ${
                    activeRegionFilter === tab.id ? "is-active" : ""
                  }`}
                  style={{ padding: "0.6rem 1.2rem", fontSize: "0.72rem" }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => summonGuidingWind()}
              className="got-btn"
              style={{ padding: "0.65rem 1.35rem", fontSize: "0.74rem" }}
            >
              <span>༄ Sweep Guiding Wind Across Map</span>
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
              gap: "3rem",
              alignItems: "start",
            }}
          >
            {/* Interactive Map Canvas Box */}
            <div
              style={{
                position: "relative",
                height: "820px",
                border: "1px solid var(--color-gold)",
                backgroundImage: "url(/tsushima/map-tsushima.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                overflow: "hidden",
                boxShadow: "0 30px 90px rgba(0,0,0,0.85)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at center, rgba(7,7,9,0.2) 25%, rgba(7,7,9,0.82) 100%)",
                }}
              />

              {/* Horizontal Region Divider Lines */}
              <div
                style={{
                  position: "absolute",
                  top: "33%",
                  left: "6%",
                  right: "6%",
                  borderBottom: "1px dashed rgba(226, 184, 87, 0.35)",
                  paddingBottom: "0.3rem",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.66rem",
                  letterSpacing: "0.2em",
                  color: "var(--color-gold)",
                  fontFamily: "var(--font-display)",
                  pointerEvents: "none",
                }}
              >
                <span>▲ ACT III · KAMIAGATA</span>
                <span>上県</span>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: "64%",
                  left: "6%",
                  right: "6%",
                  borderBottom: "1px dashed rgba(226, 184, 87, 0.35)",
                  paddingBottom: "0.3rem",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.66rem",
                  letterSpacing: "0.2em",
                  color: "var(--color-gold)",
                  fontFamily: "var(--font-display)",
                  pointerEvents: "none",
                }}
              >
                <span>▲ ACT II · TOYOTAMA</span>
                <span>▼ ACT I · IZUHARA (厳原)</span>
              </div>

              {/* Stronghold Pins */}
              {visibleMarkers.map((p) => {
                const isSelected = selectedProject.slug === p.slug;
                const isMythic = p.taleType === "mythic";
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => {
                      playKatanaSlash();
                      setSelectedProject(p);
                    }}
                    style={{
                      position: "absolute",
                      left: `${p.mapCoords.x}%`,
                      top: `${p.mapCoords.y}%`,
                      transform: "translate(-50%, -50%)",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      zIndex: isSelected ? 20 : 10,
                    }}
                    title={`${p.title} — ${p.locationName}`}
                  >
                    <span
                      style={{
                        width: isSelected ? "24px" : isMythic ? "18px" : "14px",
                        height: isSelected ? "24px" : isMythic ? "18px" : "14px",
                        borderRadius: "50%",
                        background: isSelected
                          ? "var(--color-gold)"
                          : isMythic
                          ? "var(--color-crimson)"
                          : "var(--color-washi)",
                        border: "2px solid #070709",
                        boxShadow: isSelected
                          ? "0 0 22px var(--color-gold)"
                          : "0 0 12px rgba(0,0,0,0.9)",
                        transition: "all 0.2s ease",
                      }}
                    />
                    <span
                      style={{
                        marginTop: "0.3rem",
                        padding: "0.18rem 0.5rem",
                        background: isSelected
                          ? "var(--color-gold)"
                          : "rgba(7, 7, 9, 0.88)",
                        color: isSelected
                          ? "var(--color-ink)"
                          : "var(--color-washi)",
                        border: `1px solid ${
                          isSelected
                            ? "var(--color-gold)"
                            : "rgba(226, 184, 87, 0.35)"
                        }`,
                        fontFamily: "var(--font-display)",
                        fontSize: "0.62rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        whiteSpace: "nowrap",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Stronghold Fast-Travel Panel */}
            <div
              className="got-card"
              style={{
                padding: 0,
                borderColor: "var(--color-gold)",
                position: "sticky",
                top: "7.5rem",
              }}
            >
              <div
                style={{
                  height: "250px",
                  backgroundImage: `url(${selectedProject.bannerImage})`,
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
                      "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.94) 100%)",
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
                  }}
                >
                  <span
                    style={{
                      padding: "0.3rem 0.75rem",
                      background: "var(--color-crimson)",
                      color: "#fff",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.66rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                    }}
                  >
                    SELECTED STRONGHOLD
                  </span>
                  <span
                    className={`stance-pill stance-pill--${selectedProject.stance}`}
                  >
                    {selectedProject.stance} Stance
                  </span>
                </div>
                <div
                  style={{
                    position: "absolute",
                    bottom: "1.25rem",
                    left: "1.75rem",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-jp)",
                      fontSize: "1.35rem",
                      color: "var(--color-gold)",
                    }}
                  >
                    {selectedProject.japaneseTitle}
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "0.18em",
                      color: "var(--color-parchment)",
                      textTransform: "uppercase",
                    }}
                  >
                    {selectedProject.locationName} · {selectedProject.act}
                  </div>
                </div>
              </div>

              <div style={{ padding: "2.25rem" }}>
                <h2
                  style={{
                    margin: "0 0 0.5rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "2rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {selectedProject.title}
                </h2>
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.2rem",
                    color: "var(--color-gold)",
                    margin: "0 0 1.25rem",
                  }}
                >
                  {selectedProject.tagline}
                </p>
                <p
                  style={{
                    color: "var(--color-parchment)",
                    fontSize: "0.95rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  {selectedProject.description}
                </p>

                <div
                  style={{
                    padding: "1rem 1.25rem",
                    borderLeft: "2px solid var(--color-gold)",
                    background: "rgba(226, 184, 87, 0.06)",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    MYTHIC REWARD · {selectedProject.reward.type}
                  </div>
                  <strong style={{ color: "var(--color-washi)" }}>
                    {selectedProject.reward.name} (
                    {selectedProject.reward.japanese})
                  </strong>
                  <p
                    style={{
                      margin: "0.3rem 0 0",
                      fontSize: "0.86rem",
                      color: "var(--color-parchment)",
                    }}
                  >
                    {selectedProject.reward.effect}
                  </p>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "2rem",
                  }}
                >
                  {selectedProject.stack.map((s) => (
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

                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <Link
                    href={`/tales/${selectedProject.slug}`}
                    onClick={() => playTaikoDrum()}
                    className="got-btn got-btn--crimson"
                    style={{ flex: 1, justifyContent: "center" }}
                  >
                    <span>⚡ Fast Travel to Project Page →</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Breakdown Cards */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">THREE PROVINCES · 三州の記録</p>
            <h2 className="got-title-lg">
              Liberation Progress Across All Three Acts
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "2.5rem",
            }}
          >
            {REGIONS.map((reg) => {
              const regionProjects = getProjectsByRegion(reg.id);
              return (
                <div key={reg.id} className="got-card">
                  <span className="got-card__corner">{reg.japanese}</span>
                  <p
                    style={{
                      margin: "0 0 0.35rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.22em",
                      color: "var(--color-crimson)",
                      textTransform: "uppercase",
                    }}
                  >
                    {reg.act} · {reg.climate}
                  </p>
                  <h3
                    style={{
                      margin: "0 0 0.5rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.85rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {reg.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.15rem",
                      color: "var(--color-gold)",
                      margin: "0 0 1rem",
                    }}
                  >
                    {reg.focus}
                  </p>
                  <p
                    style={{
                      fontSize: "0.92rem",
                      color: "var(--color-parchment)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {reg.description}
                  </p>

                  <div
                    style={{
                      borderTop: "1px solid var(--color-line)",
                      paddingTop: "1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.65rem",
                    }}
                  >
                    {regionProjects.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/tales/${p.slug}`}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "0.55rem 0.75rem",
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid var(--color-line)",
                          fontSize: "0.86rem",
                        }}
                      >
                        <strong style={{ color: "var(--color-washi)" }}>
                          ⚔ {p.title}
                        </strong>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--color-gold)",
                            fontFamily: "var(--font-display)",
                          }}
                        >
                          {p.locationName} →
                        </span>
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
