"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import {
  allProjects,
  getMythicProjects,
  getProjectsByRegion,
} from "@/lib/projects";
import { fourStances, ghostArmorSets, sacredCharms } from "@/lib/tsushima-lore";
import { philosophy, timeline } from "@/lib/content";
import { useTsushima } from "@/components/tsushima/TsushimaContext";

const TsushimaSanctuary3D = dynamic(
  () => import("@/components/tsushima/TsushimaSanctuary3D"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundImage: "url(/tsushima/hero-tsushima.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.45)",
        }}
      />
    ),
  }
);

const BatmanHomeView = dynamic(
  () => import("@/components/batman/BatmanHomeView"),
  { ssr: false }
);

const AxiomHomeView = dynamic(
  () => import("@/components/axiom/AxiomHomeView"),
  { ssr: false }
);

export default function HomePage() {
  const {
    realm,
    summonGuidingWind,
    toggleKurosawa,
    kurosawaMode,
    playTaikoDrum,
    playKatanaSlash,
  } = useTsushima();

  const [standoffDrawn, setStandoffDrawn] = useState(false);

  if (realm === "axiom") {
    return <AxiomHomeView />;
  }

  if (realm === "batman") {
    return <BatmanHomeView />;
  }

  const mythicProjects = getMythicProjects();
  const izuharaProjects = getProjectsByRegion("izuhara");
  const toyotamaProjects = getProjectsByRegion("toyotama");
  const kamiagataProjects = getProjectsByRegion("kamiagata");

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1: MONUMENTAL 3D & SUMI-E HERO SANCTUARY
      ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          minHeight: "94dvh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          borderBottom: "1px solid var(--color-line-strong)",
        }}
      >
        {/* Background Sumi-e + 3D Canvas Layer */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/tsushima/hero-tsushima.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.42,
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.78,
            zIndex: 1,
          }}
        >
          <TsushimaSanctuary3D />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, rgba(7,7,9,0.25) 0%, rgba(7,7,9,0.92) 95%), linear-gradient(180deg, rgba(7,7,9,0.5) 0%, transparent 35%, rgba(7,7,9,0.98) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        {/* Vertical Japanese Calligraphy Pillars */}
        <div
          className="got-kanji-watermark"
          style={{ top: "8%", right: "4%", opacity: 0.9 }}
        >
          対馬の冥人
        </div>

        <div
          className="got-container"
          style={{
            position: "relative",
            zIndex: 5,
            padding: "clamp(4rem, 10vh, 8rem) 0",
          }}
        >
          <div style={{ maxWidth: "920px" }}>
            <p className="got-eyebrow">
              WAY OF THE GHOST · 対馬録 · CLAN AWASTHI
            </p>

            <h1 className="got-title-xl" style={{ marginBottom: "1.5rem" }}>
              {siteConfig.name}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-jp)",
                fontSize: "clamp(1rem, 1.8vw, 1.35rem)",
                letterSpacing: "0.28em",
                color: "var(--color-crimson)",
                margin: "0 0 1.75rem",
              }}
            >
              {siteConfig.role.toUpperCase()}
            </p>

            <p className="got-lead" style={{ marginBottom: "2.75rem" }}>
              {siteConfig.summary} Across the island of engineering, strongholds
              stand liberated — from Zynon and AgentOS to LiveScope, Kairos, and
              TinyRedis. Follow the Guiding Wind through every Tale.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1.1rem",
                alignItems: "center",
              }}
            >
              <Link
                href="/tales"
                onClick={() => playTaikoDrum()}
                className="got-btn got-btn--crimson"
              >
                <span>⚔ Enter the Tales ({allProjects.length} Projects)</span>
              </Link>

              <Link
                href="/map"
                onClick={() => playKatanaSlash()}
                className="got-btn"
              >
                <span>◈ Open Island Map</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  summonGuidingWind();
                  setStandoffDrawn(true);
                }}
                className="got-btn"
              >
                <span>༄ Summon Guiding Wind</span>
              </button>

              <button
                type="button"
                onClick={toggleKurosawa}
                className="got-btn"
                style={{
                  borderColor: kurosawaMode
                    ? "var(--color-crimson)"
                    : "var(--color-line-strong)",
                }}
              >
                <span>
                  {kurosawaMode
                    ? "◉ Exit Kurosawa Mode"
                    : "◐ Kurosawa Cinema Mode"}
                </span>
              </button>
            </div>

            {standoffDrawn && (
              <div
                style={{
                  marginTop: "2.5rem",
                  padding: "1.25rem 1.75rem",
                  borderLeft: "3px solid var(--color-gold)",
                  background: "rgba(13, 13, 17, 0.85)",
                  maxWidth: "620px",
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-display)",
                    fontSize: "0.74rem",
                    letterSpacing: "0.22em",
                    color: "var(--color-gold)",
                  }}
                >
                  GUIDING WIND ACTIVE · 風の導き
                </p>
                <p
                  style={{
                    margin: "0.4rem 0 0",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.15rem",
                    color: "var(--color-washi)",
                  }}
                >
                  The wind blows north toward <strong>Kamiagata</strong> — where
                  the Mythic Tales of <em>Zynon</em>, <em>LiveScope</em>,{" "}
                  <em>Kairos</em>, and <em>TinyRedis</em> await your inspection.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Legend Bar inside Hero */}
          <div
            style={{
              marginTop: "clamp(4rem, 8vh, 6.5rem)",
              paddingTop: "2rem",
              borderTop: "1px solid var(--color-line)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "2rem",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  color: "var(--color-gold)",
                }}
              >
                {allProjects.length} Tales
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-ash)",
                }}
              >
                Every Project Has Its Own Scroll Page
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  color: "var(--color-crimson)",
                }}
              >
                3 Regions
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-ash)",
                }}
              >
                Izuhara · Toyotama · Kamiagata
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  color: "var(--color-washi)",
                }}
              >
                4 Stances
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-ash)",
                }}
              >
                Stone · Water · Wind · Moon
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  color: "var(--color-gold)",
                }}
              >
                9 Sanctuaries
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-ash)",
                }}
              >
                Map, Tales, Mythic, Gear, Shrines & More
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2: MYTHIC TALES (伝承) — THE 5 LEGENDARY SYSTEMS
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div
          className="got-kanji-watermark"
          style={{ top: "6rem", left: "2%" }}
        >
          伝承の巻
        </div>

        <div className="got-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "2rem",
              marginBottom: "4.5rem",
            }}
          >
            <div>
              <p className="got-eyebrow">MYTHIC TALES · 伝承 · ACT III</p>
              <h2 className="got-title-lg">
                Legendary Weapons of Engineering
              </h2>
              <p className="got-lead" style={{ marginTop: "1rem" }}>
                In Ghost of Tsushima, Mythic Tales are told through ink-wash
                paintings by the musician Yamato and reward the Ghost with
                unrivaled techniques. Here are the flagship architectures forged
                from first principles.
              </p>
            </div>
            <Link href="/mythic" className="got-btn">
              <span>Explore All Mythic Tales →</span>
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4.5rem",
            }}
          >
            {mythicProjects.map((project, index) => (
              <div
                key={project.slug}
                className="got-card"
                style={{
                  padding: 0,
                  display: "grid",
                  gridTemplateColumns:
                    index % 2 === 0 ? "1.15fr 1fr" : "1fr 1.15fr",
                  minHeight: "460px",
                }}
              >
                {/* Sumi-e Artwork Column */}
                <div
                  style={{
                    position: "relative",
                    minHeight: "340px",
                    order: index % 2 === 0 ? 1 : 2,
                    backgroundImage: `url(${project.bannerImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.85) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: "1.75rem",
                      left: "1.75rem",
                      right: "1.75rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-jp)",
                          fontSize: "1.35rem",
                          color: "var(--color-gold)",
                          display: "block",
                        }}
                      >
                        {project.japaneseTitle}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "var(--color-parchment)",
                        }}
                      >
                        {project.locationName} · {project.act}
                      </span>
                    </div>
                    <span className={`stance-pill stance-pill--${project.stance}`}>
                      {project.stance.toUpperCase()} STANCE
                    </span>
                  </div>
                </div>

                {/* Narrative & Technical Details Column */}
                <div
                  style={{
                    padding: "clamp(2.25rem, 4vw, 3.75rem)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    order: index % 2 === 0 ? 2 : 1,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "1rem",
                        gap: "1rem",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "0.72rem",
                          letterSpacing: "0.24em",
                          color: "var(--color-crimson)",
                          textTransform: "uppercase",
                        }}
                      >
                        {project.taleTypeLabel} · {project.year}
                      </span>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          letterSpacing: "0.14em",
                          color: "var(--color-gold)",
                          textTransform: "uppercase",
                        }}
                      >
                        Reward: {project.reward.name}
                      </span>
                    </div>

                    <h3
                      style={{
                        margin: "0 0 0.85rem",
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                        color: "var(--color-washi)",
                      }}
                    >
                      The Tale of {project.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.25rem",
                        color: "var(--color-gold)",
                        margin: "0 0 1.25rem",
                      }}
                    >
                      {project.tagline}
                    </p>

                    <p
                      style={{
                        color: "var(--color-parchment)",
                        fontSize: "0.96rem",
                        margin: "0 0 1.75rem",
                      }}
                    >
                      {project.description}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.45rem",
                        marginBottom: "2rem",
                      }}
                    >
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            padding: "0.25rem 0.65rem",
                            border: "1px solid var(--color-line)",
                            fontSize: "0.74rem",
                            color: "var(--color-parchment)",
                            background: "rgba(255,255,255,0.02)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "1.5rem",
                      borderTop: "1px solid var(--color-line)",
                      flexWrap: "wrap",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontStyle: "italic",
                        color: "var(--color-ash)",
                        fontSize: "0.95rem",
                      }}
                    >
                      “{project.haiku[0]} {project.haiku[1]}”
                    </div>

                    <Link
                      href={`/tales/${project.slug}`}
                      onClick={() => playTaikoDrum()}
                      className="got-btn got-btn--crimson"
                      style={{ padding: "0.7rem 1.4rem", fontSize: "0.74rem" }}
                    >
                      <span>Read Full Tale Scroll →</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3: COMPLETE ROSTER OF ALL 16 LIBERATED STRONGHOLDS
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "4rem" }}>
            <p className="got-eyebrow">COMPLETE JOURNAL · 全十六譚</p>
            <h2 className="got-title-lg">
              Every Tale on the Island ({allProjects.length} Dedicated Pages)
            </h2>
            <p className="got-lead" style={{ marginTop: "1rem" }}>
              Select any stronghold below to enter its dedicated full-screen
              scroll page — complete with architectural diagrams, combat
              challenges, mission objectives, haiku reflection, and stack
              charms.
            </p>
          </div>

          {(
            [
              {
                title: "Act III · Kamiagata (The Frozen North — Flagship Mythic Systems)",
                jp: "第三幕 ・ 上県",
                list: kamiagataProjects,
              },
              {
                title: "Act II · Toyotama (The Central Wetlands — Sensei Tales & AI/Distributed Engines)",
                jp: "第二幕 ・ 豊玉",
                list: toyotamaProjects,
              },
              {
                title: "Act I · Izuhara (The Southern Coast — Foundational Tales & Forges)",
                jp: "第一幕 ・ 厳原",
                list: izuharaProjects,
              },
            ] as const
          ).map((regionGroup) => (
            <div key={regionGroup.title} style={{ marginBottom: "5rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  borderBottom: "1px solid var(--color-line-strong)",
                  paddingBottom: "1rem",
                  marginBottom: "2.5rem",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-display)",
                    fontSize: "1.25rem",
                    letterSpacing: "0.14em",
                    color: "var(--color-gold)",
                    textTransform: "uppercase",
                  }}
                >
                  {regionGroup.title}
                </h3>
                <span
                  style={{
                    fontFamily: "var(--font-jp)",
                    fontSize: "1rem",
                    color: "var(--color-crimson)",
                    letterSpacing: "0.2em",
                  }}
                >
                  {regionGroup.jp} · {regionGroup.list.length} TALES
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                  gap: "2.25rem",
                }}
              >
                {regionGroup.list.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/tales/${p.slug}`}
                    onClick={() => playKatanaSlash()}
                    className="got-card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      padding: 0,
                    }}
                  >
                    {/* Card Banner */}
                    <div
                      style={{
                        height: "190px",
                        backgroundImage: `url(${p.bannerImage})`,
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
                            "linear-gradient(180deg, rgba(7,7,9,0.15) 0%, rgba(7,7,9,0.9) 100%)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: "1rem",
                          left: "1.25rem",
                          right: "1.25rem",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            padding: "0.25rem 0.6rem",
                            background: "rgba(7,7,9,0.82)",
                            border: "1px solid var(--color-line)",
                            color: "var(--color-gold)",
                          }}
                        >
                          {p.taleTypeLabel}
                        </span>
                        <span className={`stance-pill stance-pill--${p.stance}`}>
                          {p.stance}
                        </span>
                      </div>
                      <div
                        style={{
                          position: "absolute",
                          bottom: "0.85rem",
                          left: "1.25rem",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-jp)",
                            fontSize: "0.85rem",
                            color: "var(--color-crimson)",
                            letterSpacing: "0.15em",
                          }}
                        >
                          {p.japaneseTitle}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: "1.85rem" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <h4
                          style={{
                            margin: 0,
                            fontFamily: "var(--font-display)",
                            fontSize: "1.4rem",
                            color: "var(--color-washi)",
                          }}
                        >
                          {p.title}
                        </h4>
                        <span
                          style={{
                            fontSize: "0.72rem",
                            color: "var(--color-ash)",
                            fontFamily: "var(--font-display)",
                          }}
                        >
                          {p.year}
                        </span>
                      </div>

                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "1.1rem",
                          color: "var(--color-parchment)",
                          margin: "0 0 1.25rem",
                          lineHeight: 1.5,
                        }}
                      >
                        {p.tagline}
                      </p>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.35rem",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {p.stack.slice(0, 5).map((s) => (
                          <span
                            key={s}
                            style={{
                              fontSize: "0.7rem",
                              padding: "0.18rem 0.5rem",
                              border: "1px solid var(--color-line)",
                              color: "var(--color-ash)",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          paddingTop: "1rem",
                          borderTop: "1px solid rgba(226,184,87,0.12)",
                          fontFamily: "var(--font-display)",
                          fontSize: "0.72rem",
                          letterSpacing: "0.16em",
                          color: "var(--color-gold)",
                          textTransform: "uppercase",
                        }}
                      >
                        <span>{p.locationName}</span>
                        <span>Enter Tale →</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4: THE FOUR COMBAT STANCES OF ENGINEERING
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div
          className="got-kanji-watermark"
          style={{ top: "4rem", right: "3%" }}
        >
          四つの型
        </div>

        <div className="got-container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "2rem",
              marginBottom: "4rem",
            }}
          >
            <div>
              <p className="got-eyebrow">TECHNIQUES · 四つの型</p>
              <h2 className="got-title-lg">The Four Stances of the Ghost</h2>
              <p className="got-lead" style={{ marginTop: "1rem" }}>
                Just as Jin Sakai switches between Stone, Water, Wind, and Moon
                stances to break different enemy guards, every engineering
                problem demands the right stance.
              </p>
            </div>
            <Link href="/techniques" className="got-btn">
              <span>Inspect Full Skill Trees →</span>
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "2rem",
            }}
          >
            {fourStances.map((st) => (
              <div key={st.id} className="got-card">
                <span className="got-card__corner">{st.japanese}</span>
                <p
                  style={{
                    margin: "0 0 0.4rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.22em",
                    color: st.accent,
                    textTransform: "uppercase",
                  }}
                >
                  {st.romaji}
                </p>
                <h3
                  style={{
                    margin: "0 0 0.5rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.65rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {st.name}
                </h3>
                <p
                  style={{
                    margin: "0 0 1.25rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.15rem",
                    color: "var(--color-gold)",
                  }}
                >
                  {st.subtitle}
                </p>
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--color-parchment)",
                    marginBottom: "1.5rem",
                  }}
                >
                  {st.philosophy}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 1.75rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.65rem",
                  }}
                >
                  {st.techniques.map((t) => (
                    <li
                      key={t.name}
                      style={{
                        paddingLeft: "0.85rem",
                        borderLeft: `2px solid ${st.accent}`,
                        fontSize: "0.86rem",
                      }}
                    >
                      <strong style={{ color: "var(--color-washi)" }}>
                        {t.name}
                      </strong>{" "}
                      <span style={{ color: "var(--color-ash)" }}>
                        ({t.japanese})
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/techniques"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.74rem",
                    letterSpacing: "0.18em",
                    color: st.accent,
                    textTransform: "uppercase",
                  }}
                >
                  Master {st.name} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 5: WORLD HUBS — EXPLORE EVERY SANCTUARY PAGE
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "4rem" }}>
            <p className="got-eyebrow">EXPANSIVE REALM · 諸国巡礼</p>
            <h2 className="got-title-lg">
              Nine Sanctuaries Across the Island
            </h2>
            <p className="got-lead" style={{ marginTop: "1rem" }}>
              Every menu tab from Ghost of Tsushima is realized as a full,
              generous page in this portfolio.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "2.25rem",
            }}
          >
            {[
              {
                href: "/map",
                jp: "対馬全図",
                title: "Interactive Island Map",
                desc: "Survey Izuhara, Toyotama, and Kamiagata. Pinpoint all 16 strongholds on the cartographic scroll and fast-travel directly to any system.",
                img: "/tsushima/map-tsushima.jpg",
              },
              {
                href: "/gear",
                jp: "装束・護符",
                title: "Samurai Gear & Sacred Charms",
                desc: "Inspect the Ghost Architect Armor sets, Sakai Katana kits, and 8 Major & Minor Charms representing production engineering capabilities.",
                img: "/tsushima/gear-arsenal.jpg",
              },
              {
                href: "/shrines",
                jp: "社・俳句・竹斬り",
                title: "Haiku Overlooks, Bamboo Strikes & Dojo",
                desc: "Compose interactive engineering Haiku to earn headbands, test reflexes at the Bamboo Strike mini-game, and inspect live GitHub & LeetCode records.",
                img: "/tsushima/shrine-haiku.jpg",
              },
              {
                href: "/chronicles",
                jp: "年代記・武士道",
                title: "Chronicles, Bushido Code & Scrolls",
                desc: "Walk the timeline from 2021 Python beginnings to 2026 B.Tech CS, LiveScope, and Zynon. Read the 6 Bushido doctrines and library of scrolls.",
                img: "/tsushima/tale-pavilion.jpg",
              },
            ].map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="got-card"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <div
                  style={{
                    height: "240px",
                    backgroundImage: `url(${hub.img})`,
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
                        "linear-gradient(180deg, transparent 20%, rgba(7,7,9,0.95) 100%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "1rem",
                      left: "1.75rem",
                      fontFamily: "var(--font-jp)",
                      fontSize: "1.1rem",
                      color: "var(--color-gold)",
                      letterSpacing: "0.2em",
                    }}
                  >
                    {hub.jp}
                  </span>
                </div>
                <div style={{ padding: "2rem" }}>
                  <h3
                    style={{
                      margin: "0 0 0.75rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.55rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {hub.title}
                  </h3>
                  <p
                    style={{
                      margin: "0 0 1.5rem",
                      color: "var(--color-parchment)",
                      fontSize: "0.95rem",
                    }}
                  >
                    {hub.desc}
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.18em",
                      color: "var(--color-crimson)",
                      textTransform: "uppercase",
                    }}
                  >
                    Fast Travel to Sanctuary →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 6: BUSHIDO DOCTRINE & TIMELINE PREVIEW
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "4rem",
            }}
          >
            <div>
              <p className="got-eyebrow">CODE OF THE GHOST · 武士道</p>
              <h2 className="got-title-lg" style={{ marginBottom: "2rem" }}>
                Six Oaths of Engineering
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                {philosophy.map((oath, i) => (
                  <div
                    key={oath}
                    style={{
                      padding: "1.25rem 1.5rem",
                      borderLeft: "2px solid var(--color-gold)",
                      background: "rgba(20, 20, 27, 0.65)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.68rem",
                        letterSpacing: "0.2em",
                        color: "var(--color-crimson)",
                        display: "block",
                        marginBottom: "0.3rem",
                      }}
                    >
                      OATH 0{i + 1}
                    </span>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.25rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      {oath}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="got-eyebrow">PATH OF THE SAMURAI · 歩み</p>
              <h2 className="got-title-lg" style={{ marginBottom: "2rem" }}>
                Chronicle Milestones (2021–2026)
              </h2>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                {timeline.map((entry) => (
                  <div
                    key={`${entry.year}-${entry.title}`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "5.5rem 1fr",
                      gap: "1.25rem",
                      padding: "1.15rem 0",
                      borderBottom: "1px solid var(--color-line)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1rem",
                        fontWeight: 700,
                        color: "var(--color-gold)",
                      }}
                    >
                      {entry.year}
                    </span>
                    <div>
                      <h4
                        style={{
                          margin: "0 0 0.35rem",
                          fontFamily: "var(--font-display)",
                          fontSize: "1.05rem",
                          color: "var(--color-washi)",
                        }}
                      >
                        {entry.title}
                      </h4>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.9rem",
                          color: "var(--color-parchment)",
                        }}
                      >
                        {entry.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: "2rem" }}>
                <Link href="/chronicles" className="got-btn">
                  <span>Read Full Chronicles & Scrolls →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
