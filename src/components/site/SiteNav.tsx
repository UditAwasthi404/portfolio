"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { primaryNav } from "@/lib/nav";
import CommandPalette, { type PaletteItem } from "./CommandPalette";

export default function SiteNav({ extraItems }: { extraItems: PaletteItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/work") {
      return (
        pathname.startsWith("/work") ||
        pathname.startsWith("/tales") ||
        pathname.startsWith("/mythic")
      );
    }
    if (href === "/about") {
      return pathname.startsWith("/about") || pathname.startsWith("/chronicles");
    }
    if (href === "/contact") {
      return pathname.startsWith("/contact") || pathname.startsWith("/council");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="glass sticky top-0 z-50 border-b border-[var(--color-hairline)]">
        <div className="container flex h-14 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] font-mono text-[0.7rem] text-[var(--color-text)]">
              UA
            </span>
            <span className="text-sm tracking-tight text-[var(--color-text)]">
              {siteConfig.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                data-active={isActive(link.href)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn hidden sm:inline-flex"
              onClick={() => setOpen(true)}
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span className="text-[var(--color-muted)]">Jump</span>
              <span className="kbd">⌘K</span>
            </button>
            <button
              type="button"
              className="icon-btn sm:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open command palette"
            >
              <Command size={15} />
            </button>
            <button
              type="button"
              className="icon-btn md:hidden"
              onClick={() => setMenu((value) => !value)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
            >
              {menu ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {menu ? (
          <nav
            className="container grid gap-1 border-t border-[var(--color-hairline)] py-3 md:hidden"
            aria-label="Mobile"
          >
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm text-[var(--color-muted)]"
                data-active={isActive(link.href)}
                onClick={() => setMenu(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>

      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        extraItems={extraItems}
      />
    </>
  );
}
