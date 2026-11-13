"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { allProjects } from "@/lib/projects";

export default function VictorianFooter() {
  return (
    <footer
      className="mt-20 border-t"
      style={{ borderColor: "var(--color-rule)", background: "var(--color-soot)" }}
    >
      <div className="vic-container py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <p className="vic-eyebrow">Colophon</p>
            <h3
              className="text-2xl text-[var(--color-vellum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {siteConfig.name}
            </h3>
            <p
              className="max-w-md text-[var(--color-mute)]"
              style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}
            >
              {siteConfig.role}. {siteConfig.summary} {allProjects.length} folios
              catalogued across the estate.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="vic-eyebrow">Rooms</p>
            <ul className="space-y-2 text-sm text-[var(--color-mute)]">
              <li>
                <Link href="/tales" className="hover:text-[var(--color-brass-bright)]">
                  Folios
                </Link>
              </li>
              <li>
                <Link href="/mythic" className="hover:text-[var(--color-brass-bright)]">
                  Magnum Opus
                </Link>
              </li>
              <li>
                <Link href="/chronicles" className="hover:text-[var(--color-brass-bright)]">
                  Annals
                </Link>
              </li>
              <li>
                <Link href="/council" className="hover:text-[var(--color-brass-bright)]">
                  Correspondence
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="vic-eyebrow">Address</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="block text-[var(--color-parchment)] hover:text-[var(--color-brass-bright)]"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.github.url}
              target="_blank"
              rel="noreferrer"
              className="block text-[var(--color-mute)] hover:text-[var(--color-brass-bright)]"
            >
              GitHub · @{siteConfig.github.username}
            </a>
            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="block text-[var(--color-mute)] hover:text-[var(--color-brass-bright)]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="vic-rule my-10" />

        <div
          className="flex flex-col gap-2 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--color-mute)] sm:flex-row sm:justify-between"
          style={{ fontFamily: "var(--font-small)" }}
        >
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>Printed for private circulation · Estate Archives</p>
        </div>
      </div>
    </footer>
  );
}
