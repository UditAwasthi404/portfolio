"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";

const LINKS = [
  { href: "/", label: "Frontispiece" },
  { href: "/tales", label: "Folios" },
  { href: "/mythic", label: "Magnum Opus" },
  { href: "/map", label: "Atlas" },
  { href: "/techniques", label: "Disciplines" },
  { href: "/gear", label: "Cabinet" },
  { href: "/shrines", label: "Observatory" },
  { href: "/chronicles", label: "Annals" },
  { href: "/council", label: "Correspondence" },
];

export default function VictorianNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/tales" && pathname.startsWith("/work")) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md"
      style={{
        background: "rgba(18, 16, 14, 0.9)",
        borderColor: "var(--color-rule)",
      }}
    >
      <div className="vic-container flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="group flex flex-col">
          <span
            className="font-[family-name:var(--font-display)] text-lg tracking-[0.08em] text-[var(--color-vellum)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {siteConfig.name}
          </span>
          <span
            className="text-[0.65rem] uppercase tracking-[0.28em] text-[var(--color-mute)]"
            style={{ fontFamily: "var(--font-small)" }}
          >
            Victorian Estate · Portfolio
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-2 text-[0.68rem] uppercase tracking-[0.2em] transition-colors"
                style={{
                  fontFamily: "var(--font-small)",
                  color: active ? "var(--color-brass-bright)" : "var(--color-mute)",
                }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 h-px w-full origin-left transition-transform"
                  style={{
                    background: "var(--color-brass)",
                    transform: active ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="xl:hidden border border-[var(--color-rule)] p-2 text-[var(--color-parchment)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          className="border-t xl:hidden"
          style={{ borderColor: "var(--color-rule)", background: "var(--color-soot)" }}
        >
          <div className="vic-container grid grid-cols-2 gap-2 py-5">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border px-3 py-3 text-[0.7rem] uppercase tracking-[0.18em]"
                style={{
                  borderColor: isActive(link.href)
                    ? "var(--color-brass)"
                    : "var(--color-rule)",
                  color: isActive(link.href)
                    ? "var(--color-brass-bright)"
                    : "var(--color-parchment)",
                  fontFamily: "var(--font-small)",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
