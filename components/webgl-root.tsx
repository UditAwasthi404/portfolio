"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SculptureCanvas = dynamic(() => import("./sculpture-canvas"), { ssr: false });

export function WebglRoot() {
  const [enabled, setEnabled] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setEnabled(!reduce.matches);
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

  if (!enabled) return null;

  return (
    <div className="webgl-root" aria-hidden="true">
      <SculptureCanvas mobile={mobile} />
    </div>
  );
}
