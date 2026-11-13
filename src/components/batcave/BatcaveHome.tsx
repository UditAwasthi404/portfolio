"use client";

import dynamic from "next/dynamic";
import BatHUD from "./BatHUD";

const BatcaveScene = dynamic(() => import("./BatcaveScene"), {
  ssr: false,
  loading: () => (
    <div className="bat-loading">
      <p>INITIALIZING BATCOMPUTER…</p>
      <div className="bat-loading__bar" />
    </div>
  ),
});

export default function BatcaveHome() {
  return (
    <div className="batcave">
      <BatcaveScene />
      <BatHUD />
      <div className="bat-scanlines" aria-hidden />
      <div className="bat-vignette" aria-hidden />
    </div>
  );
}
