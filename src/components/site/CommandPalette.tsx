"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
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
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={close}
      role="presentation"
    >
      <div
        className="glass w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_0_0_1px_var(--color-hairline)]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-3 border-b border-[var(--color-hairline)] px-4 py-3">
          <Search size={16} className="text-[var(--color-faint)]" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder="Jump to a page or project"
            className="w-full bg-transparent text-sm text-[var(--color-text)] outline-none placeholder:text-[var(--color-faint)]"
          />
          <span className="kbd">esc</span>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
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
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left"
                  style={{
                    background:
                      index === active ? "rgba(255,255,255,0.06)" : "transparent",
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
                  <span className="font-mono text-[0.68rem] uppercase tracking-wider text-[var(--color-faint)]">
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
