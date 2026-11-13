"use client";

import React, { useState, useEffect, useCallback } from "react";
import { siteConfig } from "@/lib/config";
import { haikuThemes } from "@/lib/tsushima-lore";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import { BatmanShrinesView } from "@/components/batman/BatmanSectionViews";
import { AxiomTelemetryView } from "@/components/axiom/AxiomSectionViews";
import type { GitHubProfile, GitHubRepo, LeetCodeStats } from "@/types";

const BAMBOO_COMBOS = [
  ["J", "K", "L"],
  ["A", "S", "D", "J", "K"],
  ["J", "K", "L", "A", "S", "D", "F"],
];

export default function ShrinesDojoPage() {
  const { realm, playFluteChime, playKatanaSlash, playTaikoDrum } = useTsushima();

  // Haiku Composer State
  const [selectedThemeIdx, setSelectedThemeIdx] = useState(0);
  const [line1Idx, setLine1Idx] = useState(0);
  const [line2Idx, setLine2Idx] = useState(0);
  const [line3Idx, setLine3Idx] = useState(0);
  const [earnedHeadbands, setEarnedHeadbands] = useState<string[]>([
    "Headband of Unbroken Uptime",
  ]);

  const currentHaikuTheme = haikuThemes[selectedThemeIdx];

  const completeHaiku = () => {
    playFluteChime();
    if (!earnedHeadbands.includes(currentHaikuTheme.headbandReward)) {
      setEarnedHeadbands((prev) => [...prev, currentHaikuTheme.headbandReward]);
    }
  };

  // Bamboo Strike Mini-Game State
  const [bambooRound, setBambooRound] = useState(0);
  const [bambooProgress, setBambooProgress] = useState(0);
  const [bambooWon, setBambooWon] = useState(false);

  const currentCombo = BAMBOO_COMBOS[bambooRound] || BAMBOO_COMBOS[0];

  const handleBambooStrikeKey = useCallback(
    (key: string) => {
      if (bambooWon) return;
      const expected = currentCombo[bambooProgress];
      if (key.toUpperCase() === expected) {
        playKatanaSlash();
        if (bambooProgress + 1 >= currentCombo.length) {
          if (bambooRound + 1 >= BAMBOO_COMBOS.length) {
            setBambooWon(true);
            playTaikoDrum();
          } else {
            setBambooRound((r) => r + 1);
            setBambooProgress(0);
          }
        } else {
          setBambooProgress((p) => p + 1);
        }
      } else {
        setBambooProgress(0);
      }
    },
    [
      bambooWon,
      currentCombo,
      bambooProgress,
      bambooRound,
      playKatanaSlash,
      playTaikoDrum,
    ]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        ["a", "s", "d", "f", "j", "k", "l"].includes(e.key.toLowerCase()) &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        handleBambooStrikeKey(e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleBambooStrikeKey]);

  // Live GitHub & LeetCode Dossier State
  const [ghProfile, setGhProfile] = useState<GitHubProfile | null>(null);
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>([]);
  const [lcStats, setLcStats] = useState<LeetCodeStats | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.profile) setGhProfile(data.profile);
        if (data?.repos) setGhRepos(data.repos.slice(0, 8));
      })
      .catch(() => {});

    fetch("/api/leetcode")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setLcStats(data);
      })
      .catch(() => {});
  }, []);

  if (realm === "axiom") {
    return <AxiomTelemetryView />;
  }

  if (realm === "batman") {
    return <BatmanShrinesView />;
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "66dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/shrine-haiku.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          社と鍛錬
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            SHRINES, HAIKU & BAMBOO STRIKES · 社と鍛錬場
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Sanctuaries of Mind & Blade
          </h1>
          <p className="got-lead">
            Between battles, Jin Sakai kneels at cliffside mats to compose
            Haiku, tests his resolve at Bamboo Strikes, and honors Inari
            Shrines. Compose your own engineering Haiku, strike the bamboo, and
            inspect live GitHub & LeetCode combat records.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1: INTERACTIVE HAIKU COMPOSER OVERLOOK
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">CLIFFSIDE MEDITATION · 俳句を詠む</p>
            <h2 className="got-title-lg">
              Interactive Engineering Haiku Composer
            </h2>
            <p className="got-lead" style={{ marginTop: "0.75rem" }}>
              Choose a theme of reflection and select three verses (5-7-5
              spirit) to inscribe your scroll and unlock a custom Samurai
              Headband.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
              gap: "3rem",
              alignItems: "start",
            }}
          >
            {/* Left: Verse Chooser */}
            <div className="got-card">
              <span className="got-card__corner">詠草</span>
              <h3
                style={{
                  margin: "0 0 1.25rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.35rem",
                  color: "var(--color-gold)",
                }}
              >
                1. Choose Reflection Theme
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  marginBottom: "2rem",
                }}
              >
                {haikuThemes.map((t, idx) => (
                  <button
                    key={t.theme}
                    type="button"
                    onClick={() => {
                      playFluteChime();
                      setSelectedThemeIdx(idx);
                    }}
                    className={`got-ctrl-btn ${
                      selectedThemeIdx === idx ? "is-active" : ""
                    }`}
                    style={{
                      justifyContent: "space-between",
                      padding: "0.75rem 1.1rem",
                      fontSize: "0.76rem",
                    }}
                  >
                    <span>{t.theme}</span>
                    <span>{t.japanese}</span>
                  </button>
                ))}
              </div>

              {/* Verse 1 */}
              <h4
                style={{
                  margin: "0 0 0.65rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.2em",
                  color: "var(--color-crimson)",
                  textTransform: "uppercase",
                }}
              >
                First Verse (Opening Sight)
              </h4>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                {currentHaikuTheme.firstLine.map((line, i) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => {
                      playFluteChime();
                      setLine1Idx(i);
                    }}
                    className={`got-ctrl-btn ${
                      line1Idx === i ? "is-active" : ""
                    }`}
                    style={{ padding: "0.5rem 0.85rem", textTransform: "none" }}
                  >
                    {line}
                  </button>
                ))}
              </div>

              {/* Verse 2 */}
              <h4
                style={{
                  margin: "0 0 0.65rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.2em",
                  color: "var(--color-crimson)",
                  textTransform: "uppercase",
                }}
              >
                Second Verse (The Inner Path)
              </h4>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginBottom: "1.5rem",
                }}
              >
                {currentHaikuTheme.secondLine.map((line, i) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => {
                      playFluteChime();
                      setLine2Idx(i);
                    }}
                    className={`got-ctrl-btn ${
                      line2Idx === i ? "is-active" : ""
                    }`}
                    style={{ padding: "0.5rem 0.85rem", textTransform: "none" }}
                  >
                    {line}
                  </button>
                ))}
              </div>

              {/* Verse 3 */}
              <h4
                style={{
                  margin: "0 0 0.65rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.2em",
                  color: "var(--color-crimson)",
                  textTransform: "uppercase",
                }}
              >
                Third Verse (Final Resolve)
              </h4>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  marginBottom: "2rem",
                }}
              >
                {currentHaikuTheme.thirdLine.map((line, i) => (
                  <button
                    key={line}
                    type="button"
                    onClick={() => {
                      playFluteChime();
                      setLine3Idx(i);
                    }}
                    className={`got-ctrl-btn ${
                      line3Idx === i ? "is-active" : ""
                    }`}
                    style={{ padding: "0.5rem 0.85rem", textTransform: "none" }}
                  >
                    {line}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={completeHaiku}
                className="got-btn got-btn--crimson"
                style={{ width: "100%", justifyContent: "center" }}
              >
                <span>🖌 Inscribe Haiku & Claim Headband</span>
              </button>
            </div>

            {/* Right: Inscribed Calligraphy Scroll Preview */}
            <div
              className="got-card"
              style={{
                minHeight: "480px",
                backgroundImage:
                  "linear-gradient(180deg, rgba(7,7,9,0.7), rgba(7,7,9,0.94)), url(/tsushima/shrine-haiku.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderColor: "var(--color-gold)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-jp)",
                    fontSize: "1.25rem",
                    color: "var(--color-gold)",
                    letterSpacing: "0.24em",
                    margin: "0 0 0.5rem",
                  }}
                >
                  {currentHaikuTheme.japanese}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.72rem",
                    letterSpacing: "0.22em",
                    color: "var(--color-parchment)",
                    textTransform: "uppercase",
                    marginBottom: "2.5rem",
                  }}
                >
                  {currentHaikuTheme.theme}
                </p>

                <div
                  className="got-haiku-card"
                  style={{
                    fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)",
                    marginBottom: "2.5rem",
                  }}
                >
                  <div>{currentHaikuTheme.firstLine[line1Idx]}</div>
                  <div>{currentHaikuTheme.secondLine[line2Idx]}</div>
                  <div>{currentHaikuTheme.thirdLine[line3Idx]}</div>
                </div>
              </div>

              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  border: "1px solid var(--color-gold)",
                  background: "rgba(7, 7, 9, 0.85)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    color: "var(--color-gold)",
                    marginBottom: "0.35rem",
                  }}
                >
                  UNLOCKED HEADBANDS ({earnedHeadbands.length}/3)
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {earnedHeadbands.map((hb) => (
                    <span
                      key={hb}
                      style={{
                        padding: "0.3rem 0.75rem",
                        background: "rgba(226, 184, 87, 0.14)",
                        border: "1px solid var(--color-gold)",
                        color: "var(--color-washi)",
                        fontSize: "0.78rem",
                      }}
                    >
                      ★ {hb}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2: BAMBOO STRIKE MINI-GAME (竹斬り)
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div
            className="got-card"
            style={{
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              borderColor: "var(--color-gold)",
            }}
          >
            <div
              style={{
                minHeight: "360px",
                backgroundImage: "url(/tsushima/shrine-bamboo.jpg)",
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
                    "linear-gradient(180deg, rgba(7,7,9,0.2) 0%, rgba(7,7,9,0.92) 100%)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "1.75rem",
                  left: "1.75rem",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-jp)",
                    fontSize: "1.75rem",
                    color: "var(--color-gold)",
                    display: "block",
                  }}
                >
                  竹斬りの修練
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.74rem",
                    letterSpacing: "0.2em",
                    color: "var(--color-washi)",
                  }}
                >
                  INCREASES MAXIMUM RESOLVE (精神力)
                </span>
              </div>
            </div>

            <div style={{ padding: "clamp(2rem, 4vw, 3.5rem)" }}>
              <p className="got-eyebrow">
                BAMBOO STRIKE CHALLENGE · ROUND {bambooRound + 1} OF{" "}
                {BAMBOO_COMBOS.length}
              </p>
              <h2
                style={{
                  margin: "0 0 0.75rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  color: "var(--color-washi)",
                }}
              >
                Test Your Katana Reflexes
              </h2>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "0.95rem",
                  marginBottom: "1.75rem",
                }}
              >
                Press the key sequence on your keyboard (or click each bamboo
                node in order) to cleave all stalks in a single breath and
                increase your Resolve.
              </p>

              {/* Key Sequence Nodes */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.85rem",
                  marginBottom: "2rem",
                }}
              >
                {currentCombo.map((k, idx) => {
                  const struck = bambooWon || idx < bambooProgress;
                  const isCurrent = !bambooWon && idx === bambooProgress;
                  return (
                    <button
                      key={`${k}-${idx}`}
                      type="button"
                      onClick={() => handleBambooStrikeKey(k)}
                      style={{
                        width: "58px",
                        height: "58px",
                        borderRadius: "50%",
                        border: `2px solid ${
                          struck
                            ? "var(--color-gold)"
                            : isCurrent
                            ? "var(--color-crimson)"
                            : "var(--color-line-strong)"
                        }`,
                        background: struck
                          ? "var(--color-gold)"
                          : isCurrent
                          ? "rgba(200, 40, 41, 0.25)"
                          : "rgba(7, 7, 9, 0.8)",
                        color: struck ? "var(--color-ink)" : "var(--color-washi)",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                        fontWeight: 800,
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {k}
                    </button>
                  );
                })}
              </div>

              {bambooWon ? (
                <div
                  style={{
                    padding: "1.25rem 1.5rem",
                    border: "1px solid var(--color-gold)",
                    background: "rgba(226, 184, 87, 0.12)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <strong
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-gold)",
                        display: "block",
                      }}
                    >
                      ★ BAMBOO STRIKE COMPLETE — RESOLVE INCREASED!
                    </strong>
                    <span
                      style={{
                        fontSize: "0.86rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      All 7 bamboo stalks cleaved in a single flash.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBambooWon(false);
                      setBambooRound(0);
                      setBambooProgress(0);
                    }}
                    className="got-ctrl-btn"
                  >
                    Reset Bamboo Stand
                  </button>
                </div>
              ) : (
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--color-ash)",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "0.14em",
                  }}
                >
                  NEXT STRIKE KEY:{" "}
                  <strong style={{ color: "var(--color-crimson)" }}>
                    [{currentCombo[bambooProgress]}]
                  </strong>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3: LIVE DOJO RECORDS — GITHUB & LEETCODE STATS
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">LIVE COMBAT RECORDS · 実戦の記録</p>
            <h2 className="got-title-lg">
              GitHub Forge & Competitive Dojo Telemetry
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "2.5rem",
              marginBottom: "3.5rem",
            }}
          >
            {/* GitHub Profile Card */}
            <div className="got-card">
              <span className="got-card__corner">鍛冶場</span>
              <p className="got-eyebrow">GITHUB SANCTUARY</p>
              <h3
                style={{
                  margin: "0 0 0.5rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  color: "var(--color-washi)",
                }}
              >
                @{siteConfig.github.username}
              </h3>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "0.95rem",
                  marginBottom: "1.5rem",
                }}
              >
                {ghProfile?.bio ||
                  "Full-Stack & Systems Engineer building Zynon, LiveScope, Kairos, TinyRedis, and multi-surface ecosystems."}
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-gold)",
                    }}
                  >
                    {ghProfile?.public_repos ?? "20+"}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    REPOSITORIES
                  </div>
                </div>
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-crimson)",
                    }}
                  >
                    16
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    TALES SHIPPED
                  </div>
                </div>
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {ghProfile?.followers ?? "Active"}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    ALLIES
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="got-btn"
              >
                <span>Inspect GitHub Profile →</span>
              </a>
            </div>

            {/* LeetCode / Algorithmic Dojo Card */}
            <div className="got-card">
              <span className="got-card__corner">武芸</span>
              <p className="got-eyebrow">ALGORITHMIC DOJO · LEETCODE</p>
              <h3
                style={{
                  margin: "0 0 0.5rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.65rem",
                  color: "var(--color-washi)",
                }}
              >
                Handle: {siteConfig.leetcode.username}
              </h3>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "0.95rem",
                  marginBottom: "1.5rem",
                }}
              >
                Daily kata in data structures, graph traversals, dynamic
                programming, and systems problem solving.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-jade)",
                    }}
                  >
                    {lcStats && lcStats.totalSolved > 0
                      ? lcStats.easySolved
                      : "Kata I"}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    FUNDAMENTALS
                  </div>
                </div>
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-gold)",
                    }}
                  >
                    {lcStats && lcStats.totalSolved > 0
                      ? lcStats.mediumSolved
                      : "Kata II"}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    ALGORITHMS
                  </div>
                </div>
                <div
                  style={{
                    padding: "0.9rem",
                    border: "1px solid var(--color-line)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.5rem",
                      color: "var(--color-crimson)",
                    }}
                  >
                    {lcStats && lcStats.totalSolved > 0
                      ? lcStats.hardSolved
                      : "Kata III"}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--color-ash)" }}>
                    MASTERY
                  </div>
                </div>
              </div>
            </div>
          </div>

          {ghRepos.length > 0 && (
            <div>
              <h3
                style={{
                  margin: "0 0 1.5rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.25rem",
                  letterSpacing: "0.14em",
                  color: "var(--color-gold)",
                  textTransform: "uppercase",
                }}
              >
                Recently Updated Public Scrolls on GitHub
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                {ghRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="got-card"
                  >
                    <h4
                      style={{
                        margin: "0 0 0.4rem",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.15rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      {repo.name}
                    </h4>
                    <p
                      style={{
                        fontSize: "0.86rem",
                        color: "var(--color-parchment)",
                        margin: "0 0 1rem",
                      }}
                    >
                      {repo.description || " Samurais speak through code."}
                    </p>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--color-gold)",
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      {repo.language || "TypeScript"} →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
