"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { siteConfig } from "@/lib/config";
import { primaryNav } from "@/lib/nav";
import CommandPalette, { type PaletteItem } from "./CommandPalette";

export default function SiteNav({ extraItems }: { extraItems: PaletteItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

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

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 14);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "glass border-b border-[var(--color-hairline-strong)]"
            : "border-b border-[var(--color-hairline)] bg-[var(--color-canvas)]/70"
        }`}
      >
        <div className="container flex h-14 items-center justify-between gap-4">
          <Link href="/" className="flex items-baseline gap-2.5">
            <span className="font-serif text-lg tracking-[-0.02em] text-[var(--color-text)]">
              {siteConfig.name}
            </span>
            <span className="hidden font-mono text-[0.6rem] tracking-[0.12em] uppercase text-[var(--color-faint)] sm:inline">
              Vol. 02
            </span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {primaryNav.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link"
                  data-active={active}
                >
                  {link.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[var(--color-blueprint)]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="icon-btn hidden sm:inline-flex"
              onClick={() => setOpen(true)}
              aria-label="Open command palette"
            >
              ⌘K
            </button>
            <button
              type="button"
              className="icon-btn md:hidden"
              onClick={() => setMenu((value) => !value)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
            >
              {menu ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[var(--color-blueprint)] opacity-60"
          style={{ scaleX }}
        />

        {menu ? (
          <nav
            className="container grid gap-1 border-t border-[var(--color-hairline)] bg-[var(--color-canvas)] py-3 md:hidden"
            aria-label="Mobile"
          >
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 font-mono text-xs tracking-[0.08em] uppercase text-[var(--color-muted)] data-[active=true]:text-[var(--color-blueprint)]"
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
