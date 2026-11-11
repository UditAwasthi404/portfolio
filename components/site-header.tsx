"use client";

import { useEffect, useId, useRef, useState } from "react";
import { contactLinks, menuItems, name } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("portfolio-menu", { detail: open }));
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const button = buttonRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const getItems = () =>
      panel ? [...panel.querySelectorAll<HTMLElement>("a, button")] : [];

    getItems()[0]?.focus();
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = getItems();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      (previouslyFocused === button ? button : previouslyFocused)?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-bg from-45% to-transparent px-5 pt-4 pb-12 md:px-10">
        <div className="pointer-events-auto flex items-center justify-between gap-4">
          <a
            href="#top"
            className="pixel inline-flex min-h-11 items-center text-[0.72rem] tracking-wide md:text-sm"
          >
            {name}
          </a>
          <div className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.14em] md:gap-5 md:text-xs">
            <a href="#contact" className="inline-flex min-h-11 items-center px-2 hover:text-ice">
              Contact
            </a>
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex min-h-11 items-center px-2 uppercase tracking-[0.14em] hover:text-ice"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-labelledby={titleId}
        inert={!open}
        data-open={open}
        className="menu-panel fixed inset-0 z-50 bg-bg"
      >
        <div className="flex min-h-full flex-col justify-between px-5 py-6 md:px-12 md:py-8">
          <div className="flex items-center justify-between">
            <p id={titleId} className="pixel text-[0.72rem] md:text-sm">
              {name}
            </p>
            <button
              type="button"
              className="text-xs uppercase tracking-[0.14em] hover:text-ice"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>

          <nav aria-label="Menu">
            <ol className="flex flex-col gap-3">
              {menuItems.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="menu-link flex items-baseline gap-4"
                    onClick={() => setOpen(false)}
                  >
                    <span className="w-10 text-sm text-dim">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pixel text-4xl md:text-6xl">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase tracking-[0.14em] text-muted">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="hover:text-ice"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() => setOpen(false)}
                >
                  {"> "}
                  {link.label}
                  {link.external ? (
                    <span className="sr-only"> (opens in a new tab)</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
