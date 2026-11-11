"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduce.matches || !fine.matches) return;

    const onScroll = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      node.style.transform = `rotateX(${(progress * 8).toFixed(2)}deg)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="[perspective:1200px]">
      <div ref={ref} className="hero-tilt">
        {children}
      </div>
    </div>
  );
}
