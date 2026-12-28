"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import type { GitHubProfile, GitHubRepo, LeetCodeStats } from "@/types";
import PageHeader from "@/components/site/PageHeader";

export default function ObservatoryView() {
  const [ghProfile, setGhProfile] = useState<GitHubProfile | null>(null);
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>([]);
  const [lcStats, setLcStats] = useState<LeetCodeStats | null>(null);
  const [githubState, setGithubState] = useState<"loading" | "ready" | "empty">(
    "loading"
  );

  useEffect(() => {
    fetch("/api/github")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (payload?.profile) {
          setGhProfile(payload.profile);
          setGithubState("ready");
        } else {
          setGithubState("empty");
        }
        if (payload?.repos) setGhRepos(payload.repos.slice(0, 8));
      })
      .catch(() => setGithubState("empty"));

    fetch("/api/leetcode")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        const stats = payload?.stats as LeetCodeStats | null | undefined;
        if (stats && stats.totalSolved > 0) setLcStats(stats);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader
        index="07 — Observatory"
        title="Live signals"
        lead="GitHub and practice stats, pulled live. If a source is quiet, this page stays quiet too."
      />
      <div className="container grid gap-4 pb-20 lg:grid-cols-2">
        <section className="card p-6">
          <p className="eyebrow">GitHub</p>
          <h2 className="text-2xl tracking-tight">@{siteConfig.github.username}</h2>
          {githubState === "ready" && ghProfile ? (
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Stat label="Repos" value={String(ghProfile.public_repos)} />
              <Stat label="Followers" value={String(ghProfile.followers)} />
              <Stat label="Following" value={String(ghProfile.following)} />
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              {githubState === "loading"
                ? "Reading GitHub…"
                : "GitHub data is unavailable right now."}
            </p>
          )}
          <div className="mt-6 space-y-1">
            {ghRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between border-b border-[var(--color-hairline)] py-3 text-sm"
              >
                <span>{repo.name}</span>
                <span className="font-mono text-xs text-[var(--color-faint)]">
                  {repo.language ?? "—"}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <p className="eyebrow">Practice</p>
          <h2 className="text-2xl tracking-tight">LeetCode</h2>
          {lcStats ? (
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Stat label="Solved" value={String(lcStats.totalSolved)} />
              <Stat label="Ranking" value={String(lcStats.ranking || "—")} />
              <Stat label="Easy" value={String(lcStats.easySolved)} />
              <Stat label="Medium" value={String(lcStats.mediumSolved)} />
            </div>
          ) : (
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              No live LeetCode snapshot to show yet.
            </p>
          )}
          <a
            className="btn mt-6"
            href={siteConfig.githubWorld.url}
            target="_blank"
            rel="noreferrer"
          >
            Open 3D GitHub World
          </a>
        </section>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[var(--color-hairline)] bg-[var(--color-canvas)] p-3">
      <p className="font-mono text-lg text-[var(--color-blueprint)]">{value}</p>
      <p className="text-xs text-[var(--color-faint)]">{label}</p>
    </div>
  );
}
