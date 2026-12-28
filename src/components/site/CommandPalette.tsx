"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { siteRoutes } from "@/lib/nav";

export type PaletteItem = {
  href: string;
  label: string;
  hint: string;
  group: string;
};

export default function CommandPalette({
  open,
  onClose,
  extraItems = [],
}: {
  open: boolean;
  onClose: () => void;
  extraItems?: PaletteItem[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const close = useCallback(() => {
    setQuery("");
    setActive(0);
    onClose();
  }, [onClose]);

  const items = useMemo<PaletteItem[]>(() => {
    const pages = siteRoutes.map((route) => ({
      href: route.href,
      label: route.label,
      hint: route.hint,
      group: "Pages",
    }));
    return [...pages, ...extraItems];
  }, [extraItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.group}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((value) => Math.min(value + 1, Math.max(filtered.length - 1, 0)));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((value) => Math.max(value - 1, 0));
      }
      if (event.key === "Enter" && filtered[active]) {
        event.preventDefault();
        router.push(filtered[active].href);
        close();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, filtered, open, router]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[#162947]/35 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={close}
      role="presentation"
    >
      <div
        className="plate-frame w-full max-w-xl overflow-hidden bg-[var(--color-surface)] shadow-[0_24px_60px_rgba(14,40,80,0.18)]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-hairline)] px-4 py-3">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[var(--color-blueprint)]">
            Index
          </span>
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Jump to a page or project…"
            className="w-full bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-faint)]"
          />
          <span className="kbd">esc</span>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-[var(--color-muted)]">
              Nothing matches that.
            </li>
          ) : (
            filtered.map((item, index) => (
              <li key={`${item.group}-${item.href}`}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => {
                    router.push(item.href);
                    close();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-2.5 text-left transition-colors"
                  style={{
                    background:
                      index === active ? "rgba(22,58,112,0.08)" : "transparent",
                  }}
                >
                  <span>
                    <span className="block text-sm text-[var(--color-text)]">
                      {item.label}
                    </span>
                    <span className="block text-xs text-[var(--color-faint)]">
                      {item.hint}
                    </span>
                  </span>
                  <span className="font-mono text-[0.64rem] uppercase tracking-wider text-[var(--color-blueprint)]">
                    {item.group}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
