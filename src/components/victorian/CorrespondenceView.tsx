"use client";

import React, { useState } from "react";
import { siteConfig } from "@/lib/config";
import { getSocialProfiles } from "@/lib/social";

export default function CorrespondenceView() {
  const profiles = getSocialProfiles();
  const [name, setName] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Estate Correspondence] From ${name || "Correspondent"}${
        affiliation ? ` (${affiliation})` : ""
      }`
    );
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div>
      <section className="vic-section" style={{ paddingTop: "5rem" }}>
        <div className="vic-container grid gap-14 lg:grid-cols-2">
          <div>
            <p className="vic-eyebrow">Calling Card</p>
            <h1 className="vic-title-lg mb-3">Correspondence</h1>
            <p className="vic-lead mb-8">
              Address the estate for roles, collaborations, or technical
              inquiry.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Field
                label="Name"
                value={name}
                onChange={setName}
                placeholder="Your name"
              />
              <Field
                label="Affiliation"
                value={affiliation}
                onChange={setAffiliation}
                placeholder="Company, school, or society"
              />
              <div>
                <label
                  className="mb-2 block text-[0.65rem] uppercase tracking-[0.2em] text-[var(--color-mute)]"
                  style={{ fontFamily: "var(--font-small)" }}
                >
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  required
                  className="w-full border bg-transparent px-3 py-3 text-[var(--color-parchment)] outline-none"
                  style={{
                    borderColor: "var(--color-rule)",
                    fontFamily: "var(--font-serif)",
                  }}
                  placeholder="Your letter…"
                />
              </div>
              <button type="submit" className="vic-btn vic-btn--solid">
                Dispatch Letter
              </button>
            </form>
          </div>

          <div>
            <p className="vic-eyebrow">Directories</p>
            <h2
              className="mb-6 text-2xl text-[var(--color-vellum)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Public Addresses
            </h2>
            <div className="space-y-3">
              {profiles.map((profile) => (
                <a
                  key={profile.platform}
                  href={profile.url}
                  target={profile.platform === "Email" ? undefined : "_blank"}
                  rel={profile.platform === "Email" ? undefined : "noreferrer"}
                  className="flex items-center justify-between border px-4 py-4 transition-colors hover:border-[var(--color-brass)]"
                  style={{ borderColor: "var(--color-rule)" }}
                >
                  <span>
                    <span className="block text-[var(--color-vellum)]">
                      {profile.platform}
                    </span>
                    <span className="text-sm text-[var(--color-mute)]">
                      {profile.username}
                    </span>
                  </span>
                  <span className="text-[var(--color-brass)]">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label
        className="mb-2 block text-[0.65rem] uppercase tracking-[0.2em] text-[var(--color-mute)]"
        style={{ fontFamily: "var(--font-small)" }}
      >
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border bg-transparent px-3 py-3 text-[var(--color-parchment)] outline-none"
        style={{
          borderColor: "var(--color-rule)",
          fontFamily: "var(--font-serif)",
        }}
      />
    </div>
  );
}
