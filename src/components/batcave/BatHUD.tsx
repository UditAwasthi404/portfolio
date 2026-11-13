"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function BatHUD() {
  return (
    <div className="bat-hud">
      <div className="bat-hud__corners" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </div>

      <header className="bat-hud__top">
        <div>
          <p className="bat-hud__sig">WAYNE // GRID · CLEARANCE Ω</p>
          <h1 className="bat-hud__name">{siteConfig.name}</h1>
        </div>
        <nav className="bat-hud__nav">
          <Link href="/work">Work</Link>
          <Link href="/about">Origins</Link>
          <Link href="/contact">Uplink</Link>
        </nav>
      </header>

      <div className="bat-hud__hint">
        <p>Drag to orbit · Click a screen to enter</p>
        <p className="bat-hud__status">
          <span className="pulse" /> SYS.ONLINE · THREAT NOMINAL
        </p>
      </div>

      <footer className="bat-hud__bottom">
        <a href={siteConfig.github.url} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={siteConfig.linkedin.url} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${siteConfig.email}`}>Secure mail</a>
      </footer>
    </div>
  );
}
