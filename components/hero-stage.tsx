"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const HeroCanvas = dynamic(() => import("./hero-canvas"), { ssr: false });

export function HeroStage() {
  const host = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const sync = () => {
      setMotion(!reduce.matches);
      setMobile(small.matches);
    };
    sync();
    reduce.addEventListener("change", sync);
    small.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const node = host.current;
    if (!node || !motion) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [motion]);

  return (
    <div ref={host} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className={motion ? "dot-field opacity-30" : "dot-field"} />
      {motion ? <HeroCanvas active={visible} mobile={mobile} /> : null}
    </div>
  );
}
