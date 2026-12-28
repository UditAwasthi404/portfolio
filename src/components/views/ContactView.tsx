"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import { getSocialProfiles } from "@/lib/social";
import CopyEmail from "@/components/site/CopyEmail";
import PageHeader from "@/components/site/PageHeader";

export default function ContactView() {
  const profiles = getSocialProfiles();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "the portfolio"}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <PageHeader
        index="08 — Contact"
        title="Let’s talk"
        lead="Internships, junior roles, or a project that needs another builder. Email is the fastest path."
      />
      <div className="container grid gap-6 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3">
          <div className="card p-5">
            <p className="eyebrow">Email</p>
            <p className="text-lg tracking-tight">{siteConfig.email}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a className="btn btn-primary" href={`mailto:${siteConfig.email}`}>
                Open mail
              </a>
              <CopyEmail />
            </div>
          </div>
          {profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.url}
              target={profile.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="card block p-5"
            >
              <p className="text-sm text-[var(--color-text)]">{profile.platform}</p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {profile.description}
              </p>
            </a>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-6">
          <div>
            <label className="mb-2 block text-sm text-[var(--color-muted)]" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              className="field"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              className="mb-2 block text-sm text-[var(--color-muted)]"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              className="field min-h-40"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="What are you working on?"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Send via email
          </button>
        </form>
      </div>
    </>
  );
}
