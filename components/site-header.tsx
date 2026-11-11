"use client";

import { useEffect, useId, useRef, useState } from "react";
import { menuItems, name } from "@/lib/content";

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
    const previous = document.activeElement as HTMLElement | null;
    const items = () => (panel ? [...panel.querySelectorAll<HTMLElement>("a, button")] : []);
    items()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const list = items();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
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
      previous?.focus();
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <a href="#top" data-magnetic className="header-name">
          {name}
        </a>
        <nav className="header-nav" aria-label="Sections">
          {menuItems.map((item) => (
            <a key={item.href} href={item.href} data-magnetic>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="header-menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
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
        className="menu-panel"
      >
        <div className="menu-inner">
          <div className="menu-top">
            <p id={titleId}>{name}</p>
            <button type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav aria-label="Menu">
            <ol>
              {menuItems.map((item, index) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </>
  );
}
