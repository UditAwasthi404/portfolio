"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/config";
import { getSocialProfiles } from "@/lib/social";
import { useTsushima } from "./TsushimaContext";
import { BatmanCouncilView } from "@/components/batman/BatmanSectionViews";
import { AxiomDirectView } from "@/components/axiom/AxiomSectionViews";

export default function WarCouncilView() {
  const { realm, playTaikoDrum, summonGuidingWind } = useTsushima();
  const profiles = getSocialProfiles();

  const [senderName, setSenderName] = useState("");
  const [senderClan, setSenderClan] = useState("");
  const [missionBrief, setMissionBrief] = useState("");

  if (realm === "axiom") {
    return <AxiomDirectView />;
  }

  if (realm === "batman") {
    return <BatmanCouncilView />;
  }

  const handleDispatchScroll = (e: React.FormEvent) => {
    e.preventDefault();
    playTaikoDrum();
    const subject = encodeURIComponent(
      `[War Council Dispatch] From ${senderName || "Allied Commander"} ${
        senderClan ? `(${senderClan})` : ""
      }`
    );
    const body = encodeURIComponent(missionBrief);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "65dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/tale-sentinel.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          軍議の陣
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            SUMMON THE GHOST · 軍議と烽火 · WAR COUNCIL & ALLIANCES
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Light the Signal Beacon
          </h1>
          <p className="got-lead">
            When Tsushima calls for aid, watchfires blaze across the mountain
            ridges and messenger falcons take flight. Open a direct channel with{" "}
            <strong>{siteConfig.name}</strong> for engineering roles, ambitious
            builds, or systems collaborations.
          </p>
        </div>
      </section>

      {/* Direct Dispatch & Messenger Channels */}
      <section className="got-section">
        <div className="got-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "4rem",
              alignItems: "start",
            }}
          >
            {/* Left: Seal & Send War Scroll Form */}
            <div className="got-card" style={{ borderColor: "var(--color-gold)" }}>
              <span className="got-card__corner">書状</span>
              <p className="got-eyebrow">SEAL A MISSIVE · 書状を送る</p>
              <h2
                style={{
                  margin: "0 0 0.75rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "1.95rem",
                  color: "var(--color-washi)",
                }}
              >
                Dispatch a Messenger Scroll
              </h2>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "0.95rem",
                  marginBottom: "2rem",
                }}
              >
                Inscribe your message below or write directly to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  style={{
                    color: "var(--color-gold)",
                    textDecoration: "underline",
                  }}
                >
                  {siteConfig.email}
                </a>
                .
              </p>

              <form
                onSubmit={handleDispatchScroll}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.35rem",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Your Name / Title
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Lord Shimura / Engineering Lead"
                    style={{
                      width: "100%",
                      padding: "0.85rem 1rem",
                      background: "rgba(7, 7, 9, 0.85)",
                      border: "1px solid var(--color-line-strong)",
                      color: "var(--color-washi)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Clan / Organization / Email
                  </label>
                  <input
                    type="text"
                    value={senderClan}
                    onChange={(e) => setSenderClan(e.target.value)}
                    placeholder="Clan Sakai / Company / Return Email"
                    style={{
                      width: "100%",
                      padding: "0.85rem 1rem",
                      background: "rgba(7, 7, 9, 0.85)",
                      border: "1px solid var(--color-line-strong)",
                      color: "var(--color-washi)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "0.72rem",
                      letterSpacing: "0.2em",
                      color: "var(--color-gold)",
                      textTransform: "uppercase",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Campaign Brief / Proposal
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={missionBrief}
                    onChange={(e) => setMissionBrief(e.target.value)}
                    placeholder="Describe the system, role, or alliance you wish to forge..."
                    style={{
                      width: "100%",
                      padding: "0.85rem 1rem",
                      background: "rgba(7, 7, 9, 0.85)",
                      border: "1px solid var(--color-line-strong)",
                      color: "var(--color-washi)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.95rem",
                      resize: "vertical",
                    }}
                  />
                </div>

                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <button type="submit" className="got-btn got-btn--crimson">
                    <span>🔥 Light Signal Fire & Send Scroll</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => summonGuidingWind()}
                    className="got-btn"
                  >
                    <span>༄ Summon Wind</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Direct Messenger Falcons (Social & Email Channels) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="got-card">
                <p className="got-eyebrow">DIRECT SEAL · 直通の印</p>
                <h3
                  style={{
                    margin: "0 0 0.5rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--color-gold)",
                  }}
                >
                  Primary Messenger Address
                </h3>
                <a
                  href={`mailto:${siteConfig.email}`}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.1rem, 2.2vw, 1.5rem)",
                    color: "var(--color-washi)",
                    wordBreak: "break-all",
                  }}
                >
                  {siteConfig.email}
                </a>
              </div>

              {profiles.map((p) => (
                <a
                  key={p.platform}
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="got-card"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "0.7rem",
                        letterSpacing: "0.2em",
                        color: "var(--color-crimson)",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.platform}
                    </div>
                    <h4
                      style={{
                        margin: "0.25rem 0",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        color: "var(--color-washi)",
                      }}
                    >
                      {p.username}
                    </h4>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.88rem",
                        color: "var(--color-parchment)",
                      }}
                    >
                      {p.description}
                    </p>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.78rem",
                      color: "var(--color-gold)",
                      letterSpacing: "0.14em",
                    }}
                  >
                    OPEN →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
