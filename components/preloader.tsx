"use client";

import { useEffect, useState } from "react";
import { markReady } from "@/lib/stage";
import { name } from "@/lib/content";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      markReady();
      const frame = requestAnimationFrame(() => setGone(true));
      return () => cancelAnimationFrame(frame);
    }

    document.documentElement.style.overflow = "hidden";
    const started = performance.now();
    const duration = 1400;
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - started;
      const value = Math.min(100, Math.round((elapsed / duration) * 100));
      setCount(value);
      if (elapsed < duration) return;
      window.clearInterval(timer);
      setLeaving(true);
      document.documentElement.style.overflow = "";
      markReady();
      window.setTimeout(() => setGone(true), 900);
    }, 32);

    return () => {
      window.clearInterval(timer);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className={leaving ? "preloader is-leaving" : "preloader"} role="status" aria-live="polite">
      <p className="preloader-name">{name}</p>
      <p className="preloader-count">{String(count).padStart(3, "0")}</p>
      <span className="preloader-bar" style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  );
}
