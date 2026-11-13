"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ghostArmorSets, sacredCharms } from "@/lib/tsushima-lore";
import { allProjects } from "@/lib/projects";
import { useTsushima } from "@/components/tsushima/TsushimaContext";
import { BatmanGearView } from "@/components/batman/BatmanSectionViews";
import { AxiomPrimitivesView } from "@/components/axiom/AxiomSectionViews";

export default function GearArsenalPage() {
  const { realm, playKatanaSlash, playTaikoDrum } = useTsushima();
  const [equippedArmorId, setEquippedArmorId] = useState(ghostArmorSets[0].id);

  if (realm === "axiom") {
    return <AxiomPrimitivesView />;
  }

  if (realm === "batman") {
    return <BatmanGearView />;
  }

  const equippedArmor =
    ghostArmorSets.find((a) => a.id === equippedArmorId) || ghostArmorSets[0];

  return (
    <div>
      {/* Hero Banner */}
      <section className="got-hero-banner" style={{ minHeight: "66dvh" }}>
        <div
          className="got-hero-banner__bg"
          style={{ backgroundImage: "url(/tsushima/gear-arsenal.jpg)" }}
        />
        <div className="got-hero-banner__overlay" />
        <div
          className="got-kanji-watermark"
          style={{ top: "10%", right: "4%" }}
        >
          装束と護符
        </div>

        <div className="got-hero-banner__content">
          <p className="got-eyebrow">
            ARMORY OF THE GHOST · 装束と護符 · LOADOUT & CHARMS
          </p>
          <h1 className="got-title-xl" style={{ marginBottom: "1.25rem" }}>
            Samurai Gear, Blades & Sacred Charms
          </h1>
          <p className="got-lead">
            Every warrior is defined by the armor he wears, the steel at his
            hip, and the sacred charms bound to his scabbard. Inspect the Ghost
            Architect’s engineering loadouts, katana kits, and earned relics.
          </p>
        </div>
      </section>

      {/* Section 1: Equippable Armor Sets */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">ARMOR LOADOUTS · 鎧装束</p>
            <h2 className="got-title-lg">
              Four Sets of Engineering Armor
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginBottom: "3.5rem",
            }}
          >
            {ghostArmorSets.map((armor) => {
              const isEquipped = armor.id === equippedArmorId;
              return (
                <button
                  key={armor.id}
                  type="button"
                  onClick={() => {
                    playKatanaSlash();
                    setEquippedArmorId(armor.id);
                  }}
                  className="got-card"
                  style={{
                    textAlign: "left",
                    cursor: "pointer",
                    borderColor: isEquipped
                      ? "var(--color-gold)"
                      : "var(--color-line)",
                  }}
                >
                  <span className="got-card__corner">{armor.japanese}</span>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.2em",
                      color: isEquipped
                        ? "var(--color-gold)"
                        : "var(--color-crimson)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {isEquipped ? "◈ EQUIPPED ARMOR" : armor.tier}
                  </div>
                  <h3
                    style={{
                      margin: "0 0 0.45rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {armor.name}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.88rem",
                      color: "var(--color-parchment)",
                    }}
                  >
                    {armor.role}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Equipped Armor Showcase */}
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
                backgroundImage: "url(/tsushima/gear-arsenal.jpg)",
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
                    "linear-gradient(180deg, transparent 30%, rgba(7,7,9,0.92) 100%)",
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
                  {equippedArmor.japanese}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.2em",
                    color: "var(--color-washi)",
                  }}
                >
                  {equippedArmor.tier} · MAX UPGRADE LEVEL V
                </span>
              </div>
            </div>

            <div style={{ padding: "clamp(2rem, 4vw, 3.5rem)" }}>
              <span className="got-eyebrow">CURRENTLY EQUIPPED</span>
              <h3
                style={{
                  margin: "0 0 0.75rem",
                  fontFamily: "var(--font-display)",
                  fontSize: "2.1rem",
                  color: "var(--color-washi)",
                }}
              >
                {equippedArmor.name}
              </h3>
              <p
                style={{
                  color: "var(--color-parchment)",
                  fontSize: "1rem",
                  marginBottom: "1.75rem",
                }}
              >
                {equippedArmor.description}
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  marginBottom: "2rem",
                }}
              >
                {equippedArmor.perks.map((perk, idx) => (
                  <div
                    key={perk}
                    style={{
                      padding: "0.85rem 1.15rem",
                      borderLeft: "2px solid var(--color-gold)",
                      background: "rgba(226, 184, 87, 0.06)",
                      fontSize: "0.92rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    <strong style={{ color: "var(--color-gold)" }}>
                      PERK 0{idx + 1}:
                    </strong>{" "}
                    {perk}
                  </div>
                ))}
              </div>

              <Link
                href={`/tales/${equippedArmor.linkedProjectSlug}`}
                onClick={() => playTaikoDrum()}
                className="got-btn got-btn--crimson"
              >
                <span>
                  ⚔ Inspect Forging Stronghold ({equippedArmor.linkedProjectTitle}) →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Sacred Charms (護符) */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">SACRED CHARMS · 護符一覧</p>
            <h2 className="got-title-lg">
              Major & Minor Charms Bound to the Blade
            </h2>
            <p className="got-lead" style={{ marginTop: "0.75rem" }}>
              In Ghost of Tsushima, Shinto shrines and tales grant Major and
              Minor Charms that augment combat. Each charm below is earned from
              a shipped engineering system.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "2rem",
            }}
          >
            {sacredCharms.map((charm) => (
              <div key={charm.name} className="got-card">
                <span className="got-card__corner">{charm.japanese}</span>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "0.68rem",
                    letterSpacing: "0.2em",
                    color: charm.slot.startsWith("Major")
                      ? "var(--color-gold)"
                      : "var(--color-crimson)",
                    marginBottom: "0.4rem",
                  }}
                >
                  {charm.slot}
                </div>
                <h3
                  style={{
                    margin: "0 0 0.35rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "1.35rem",
                    color: "var(--color-washi)",
                  }}
                >
                  {charm.name}
                </h3>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.05rem",
                    color: "var(--color-gold)",
                    marginBottom: "0.85rem",
                  }}
                >
                  Domain: {charm.domain}
                </div>
                <p
                  style={{
                    color: "var(--color-parchment)",
                    fontSize: "0.92rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  {charm.effect}
                </p>
                <div
                  style={{
                    fontSize: "0.75rem",
                    letterSpacing: "0.14em",
                    color: "var(--color-ash)",
                    fontFamily: "var(--font-display)",
                    textTransform: "uppercase",
                  }}
                >
                  Forged In: {charm.sourceProject}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Complete Relic & Sword Kit Vault (All 16 Project Rewards) */}
      <section className="got-section">
        <div className="got-container">
          <div style={{ marginBottom: "3.5rem" }}>
            <p className="got-eyebrow">COMPLETE RELIC VAULT · 全十六秘宝</p>
            <h2 className="got-title-lg">
              Every Sword Kit & Relic Earned Across 16 Tales
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "1.75rem",
            }}
          >
            {allProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/tales/${p.slug}`}
                className="got-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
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
                        fontSize: "0.66rem",
                        letterSpacing: "0.18em",
                        color: "var(--color-gold)",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.reward.type}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-jp)",
                        fontSize: "0.9rem",
                        color: "var(--color-crimson)",
                      }}
                    >
                      {p.reward.japanese}
                    </span>
                  </div>
                  <h4
                    style={{
                      margin: "0 0 0.5rem",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.25rem",
                      color: "var(--color-washi)",
                    }}
                  >
                    {p.reward.name}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--color-parchment)",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {p.reward.effect}
                  </p>
                </div>
                <div
                  style={{
                    paddingTop: "0.85rem",
                    borderTop: "1px solid var(--color-line)",
                    fontFamily: "var(--font-display)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.16em",
                    color: "var(--color-gold)",
                    textTransform: "uppercase",
                  }}
                >
                  From Tale: {p.title} →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
