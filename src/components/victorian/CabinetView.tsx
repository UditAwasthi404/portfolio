"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cabinetInstruments, brassSeals } from "@/lib/victorian-lore";

export default function CabinetView() {
  const [activeId, setActiveId] = useState(cabinetInstruments[0].id);
  const active =
    cabinetInstruments.find((i) => i.id === activeId) ?? cabinetInstruments[0];

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Atelier</p>
          <h1 className="vic-title-lg mb-3">Cabinet of Instruments</h1>
          <p className="vic-lead mb-12">
            Tools of the trade — principal instruments and brass seals earned
            across the estate&apos;s workshops.
          </p>

          <div className="mb-8 flex flex-wrap gap-2">
            {cabinetInstruments.map((inst) => (
              <button
                key={inst.id}
                type="button"
                className="vic-btn"
                style={{
                  borderColor:
                    activeId === inst.id
                      ? "var(--color-brass)"
                      : "var(--color-rule)",
                }}
                onClick={() => setActiveId(inst.id)}
              >
                {inst.name}
              </button>
            ))}
          </div>

          <div
            className="mb-16 border p-8"
            style={{ borderColor: "var(--color-rule)", background: "rgba(26,23,20,0.65)" }}
          >
            <p className="vic-eyebrow">{active.tier}</p>
            <h2
              className="mb-2 text-3xl text-[var(--color-vellum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {active.name}
            </h2>
            <p className="mb-4 text-[var(--color-brass)]">{active.role}</p>
            <p
              className="mb-6 max-w-3xl text-[var(--color-mute)]"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}
            >
              {active.description}
            </p>
            <ul className="mb-6 space-y-2">
              {active.perks.map((perk) => (
                <li key={perk} className="text-[var(--color-parchment)]">
                  — {perk}
                </li>
              ))}
            </ul>
            <Link
              href={`/tales/${active.linkedProjectSlug}`}
              className="vic-btn vic-btn--solid"
            >
              Related Folio · {active.linkedProjectTitle}
            </Link>
          </div>

          <p className="vic-eyebrow">Brass Seals</p>
          <h2 className="vic-title-lg mb-8" style={{ fontSize: "1.8rem" }}>
            Capabilities Proven
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {brassSeals.map((seal) => (
              <div
                key={seal.name}
                className="border p-5"
                style={{ borderColor: "var(--color-rule)" }}
              >
                <p className="vic-eyebrow">{seal.slot}</p>
                <h3
                  className="mb-2 text-xl text-[var(--color-vellum)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {seal.name}
                </h3>
                <p className="mb-2 text-sm text-[var(--color-brass)]">
                  {seal.domain}
                </p>
                <p className="m-0 mb-3 text-sm text-[var(--color-mute)]">
                  {seal.effect}
                </p>
                <p
                  className="m-0 text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-mute)]"
                  style={{ fontFamily: "var(--font-small)" }}
                >
                  Source · {seal.sourceProject}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
