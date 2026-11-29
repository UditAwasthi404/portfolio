"use client";

import { useEffect, useRef, useState } from "react";

// Ambient soundtrack, generated procedurally for this site (no third-party audio).
// Off by default and not downloaded until the visitor turns it on.
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  const fade = useRef<number | null>(null);

  useEffect(() => () => audio.current?.pause(), []);

  const toggle = () => {
    if (!audio.current) {
      const a = new Audio("/audio/core-ambient.mp3");
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      audio.current = a;
    }
    const a = audio.current;
    if (fade.current) cancelAnimationFrame(fade.current);
    const target = on ? 0 : 0.55;
    if (!on) a.play().catch(() => setOn(false));
    const step = () => {
      const d = target - a.volume;
      if (Math.abs(d) < 0.02) {
        a.volume = target;
        if (target === 0) a.pause();
        return;
      }
      a.volume = Math.min(1, Math.max(0, a.volume + Math.sign(d) * 0.02));
      fade.current = requestAnimationFrame(step);
    };
    step();
    setOn(!on);
  };

  return (
    <button className={`sound ${on ? "on" : ""}`} onClick={toggle} aria-pressed={on} aria-label={on ? "Turn soundtrack off" : "Turn soundtrack on"}>
      <span className="bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{on ? "sound on" : "sound off"}</span>
    </button>
  );
}
