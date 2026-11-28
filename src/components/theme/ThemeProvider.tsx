"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type PortfolioTheme = "victorian" | "tsushima";

export const THEME_ORDER: PortfolioTheme[] = ["victorian", "tsushima"];
const DEFAULT_THEME: PortfolioTheme = "victorian";
const STORAGE_KEY = "portfolio-theme";
const CHANGE_EVENT = "portfolio-theme-change";

function readTheme(): PortfolioTheme {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "tsushima" || saved === "victorian"
    ? saved
    : DEFAULT_THEME;
}

function writeTheme(theme: PortfolioTheme) {
  window.localStorage.setItem(STORAGE_KEY, theme);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

interface ThemeContextValue {
  theme: PortfolioTheme;
  setTheme: (theme: PortfolioTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);

  const setTheme = useCallback((next: PortfolioTheme) => {
    writeTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readTheme();
    writeTheme(current === "victorian" ? "tsushima" : "victorian");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("theme-victorian", theme === "victorian");
    document.documentElement.classList.toggle("theme-tsushima", theme === "tsushima");
    document.body.classList.toggle("theme-victorian", theme === "victorian");
    document.body.classList.toggle("theme-tsushima", theme === "tsushima");
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key.toLowerCase() === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
