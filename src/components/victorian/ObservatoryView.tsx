"use client";

import React, { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import type { GitHubProfile, GitHubRepo, LeetCodeStats } from "@/types";

export default function ObservatoryView() {
  const [ghProfile, setGhProfile] = useState<GitHubProfile | null>(null);
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>([]);
  const [lcStats, setLcStats] = useState<LeetCodeStats | null>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.profile) setGhProfile(data.profile);
        if (data?.repos) setGhRepos(data.repos.slice(0, 6));
      })
      .catch(() => {});

    fetch("/api/leetcode")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setLcStats(data);
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container">
          <p className="vic-eyebrow">Telemetry</p>
          <h1 className="vic-title-lg mb-3">Observatory</h1>
          <p className="vic-lead mb-12">
            Live instruments reading GitHub and LeetCode — a quiet window onto
            ongoing practice.
          </p>

          <div className="grid gap-8 lg:grid-cols-2">
            <div
              className="border p-6"
              style={{ borderColor: "var(--color-rule)", background: "rgba(26,23,20,0.65)" }}
            >
              <p className="vic-eyebrow">GitHub</p>
              <h2
                className="mb-2 text-2xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                @{siteConfig.github.username}
              </h2>
              {ghProfile ? (
                <div className="mb-6 grid grid-cols-3 gap-4">
                  <Stat label="Repos" value={String(ghProfile.public_repos ?? "—")} />
                  <Stat label="Followers" value={String(ghProfile.followers ?? "—")} />
                  <Stat label="Following" value={String(ghProfile.following ?? "—")} />
                </div>
              ) : (
                <p className="mb-6 text-sm text-[var(--color-mute)]">
                  Loading profile, or unavailable offline…
                </p>
              )}
              <a
                href={siteConfig.github.url}
                target="_blank"
                rel="noreferrer"
                className="vic-btn"
              >
                Open GitHub
              </a>

              <div className="mt-8 space-y-3">
                {ghRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block border-b py-3"
                    style={{ borderColor: "var(--color-rule)" }}
                  >
                    <div className="text-[var(--color-vellum)]">{repo.name}</div>
                    <div className="text-sm text-[var(--color-mute)]">
                      {repo.description || "No description"}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div
              className="border p-6"
              style={{ borderColor: "var(--color-rule)", background: "rgba(26,23,20,0.65)" }}
            >
              <p className="vic-eyebrow">LeetCode</p>
              <h2
                className="mb-2 text-2xl text-[var(--color-vellum)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                @{siteConfig.leetcode.username}
              </h2>
              {lcStats ? (
                <div className="grid grid-cols-2 gap-4">
                  <Stat label="Total Solved" value={String(lcStats.totalSolved ?? "—")} />
                  <Stat label="Easy" value={String(lcStats.easySolved ?? "—")} />
                  <Stat label="Medium" value={String(lcStats.mediumSolved ?? "—")} />
                  <Stat label="Hard" value={String(lcStats.hardSolved ?? "—")} />
                </div>
              ) : (
                <p className="text-sm text-[var(--color-mute)]">
                  Loading statistics, or unavailable offline…
                </p>
              )}

              <div className="vic-rule my-8" />

              <p className="vic-eyebrow">Education</p>
              <p
                className="m-0 text-[var(--color-parchment)]"
                style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}
              >
                {siteConfig.education.degree}
              </p>
              <p className="m-0 text-sm text-[var(--color-mute)]">
                {siteConfig.education.school}
              </p>
              <p className="m-0 text-sm text-[var(--color-mute)]">
                CGPA {siteConfig.education.cgpa} · Class of{" "}
                {siteConfig.education.expected}
              </p>
              <p className="m-0 text-sm text-[var(--color-brass)]">
                {siteConfig.education.status}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        className="text-2xl text-[var(--color-brass-bright)]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </div>
      <div
        className="text-[0.65rem] uppercase tracking-[0.16em] text-[var(--color-mute)]"
        style={{ fontFamily: "var(--font-small)" }}
      >
        {label}
      </div>
    </div>
  );
}
