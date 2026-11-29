"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { CHAPTERS, rig } from "@/lib/rig";
import { projects } from "@/lib/site";
import SoundToggle from "./SoundToggle";
import ChipFallback from "./ChipFallback";

type SceneProps = { lite: boolean; mobile: boolean; onReady: () => void };

const LABELS = ["Power", "About", ...projects.map((p) => p.name), "Stack", "Ship"];

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Experience({ children }: { children: ReactNode }) {
  const [Scene, setScene] = useState<ComponentType<SceneProps> | null>(null);
  const [mode, setMode] = useState<{ lite: boolean; mobile: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const lenisRef = useRef<{ scrollTo: (t: HTMLElement | number, o?: object) => void } | null>(null);

  // Decide device mode, then defer the heavy 3D bundle until the intro has played.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.innerWidth < 820;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const cores = navigator.hardwareConcurrency ?? 8;
    const mobile = coarse || small;
    const lite = mobile || mem <= 4 || cores <= 4 || new URLSearchParams(location.search).has("lite");
    rig.reduced = reduced;
    rig.lite = lite;
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";

    if (!hasWebGL()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time capability check on mount
      setNoGL(true);
      return;
    }

    let cancelled = false;
    let started = false;
    const start = () => {
      if (started || cancelled) return;
      started = true;
      cleanup();
      import("./scene/Scene").then((m) => {
        if (cancelled) return;
        setMode({ lite, mobile });
        setScene(() => m.default);
      });
    };
    // The intro owns the first seconds: ~2.2s on desktop, ~5s on phones (where the
    // first touch or scroll starts it sooner). Keeps the main thread free for LCP.
    const timer = window.setTimeout(() => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number })
        .requestIdleCallback;
      if (ric) ric(start, { timeout: 1200 });
      else start();
    }, lite ? 5000 : 2200);
    const kick = () => start();
    const evs = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, kick, { passive: true, once: true }));
    function cleanup() {
      window.clearTimeout(timer);
      evs.forEach((e) => window.removeEventListener(e, kick));
    }
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  // Smooth scroll + scroll-driven chapter state.
  useEffect(() => {
    let killed = false;
    let teardown = () => {};
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);
      const reduced = rig.reduced;
      let lenis: InstanceType<typeof Lenis> | null = null;
      let tick: ((t: number) => void) | null = null;
      if (!reduced) {
        lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
        lenis.on("scroll", ScrollTrigger.update);
        tick = (t: number) => lenis!.raf(t * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        lenisRef.current = lenis;
      }

      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
      const triggers = sections.map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            if (self.isActive) rig.stage = i + self.progress;
          },
          onToggle: (self) => {
            if (self.isActive) setChapter(i);
          },
        }),
      );
      const global = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          setProgress(self.progress);
          if (self.progress > 0.999) rig.stage = sections.length - 1;
          if (self.scroll() <= 0) rig.stage = 0;
        },
      });

      const reveals: gsap.core.Tween[] = [];
      if (!reduced) {
        document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
          const kids = el.querySelectorAll(":scope > *");
          reveals.push(
            gsap.fromTo(
              kids,
              { y: 40, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.06,
                scrollTrigger: { trigger: el, start: "top 80%", toggleActions: "play none none reverse" },
              },
            ),
          );
        });
        // hero title drifts away as the chip assembles
        reveals.push(
          gsap.to(".hero-inner", {
            yPercent: -30,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom 30%", scrub: true },
          }),
        );
      }

      teardown = () => {
        triggers.forEach((t) => t.kill());
        global.kill();
        reveals.forEach((r) => {
          r.scrollTrigger?.kill();
          r.kill();
        });
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
        lenisRef.current = null;
      };
    })();
    return () => {
      killed = true;
      teardown();
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      rig.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      rig.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const go = useCallback((i: number) => {
    const el = document.getElementById(CHAPTERS[i]);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: rig.reduced ? "auto" : "smooth" });
  }, []);

  const onReady = useCallback(() => setReady(true), []);

  return (
    <>
      <div className={`stage ${ready ? "is-ready" : ""}`} aria-hidden="true">
        {Scene && mode ? <Scene lite={mode.lite} mobile={mode.mobile} onReady={onReady} /> : null}
        {noGL ? <ChipFallback /> : null}
        <div className="grain" />
      </div>

      <header className="hud mono">
        <a href="#power" className="brand" onClick={(e) => (e.preventDefault(), go(0))}>
          UA<span>{"//"}</span>CORE
        </a>
        <div className="hud-right">
          <span className="hud-ch" aria-live="polite">
            CH {String(chapter).padStart(2, "0")} · {LABELS[chapter]}
          </span>
          <SoundToggle />
        </div>
      </header>

      <nav className="rail" aria-label="Chapters">
        <div className="rail-fill" style={{ transform: `scaleY(${progress})` }} />
        {LABELS.map((l, i) => (
          <button key={l} className={i === chapter ? "on" : ""} onClick={() => go(i)} aria-label={`Go to ${l}`}>
            <span className="mono">{l}</span>
          </button>
        ))}
      </nav>

      {!ready && !noGL ? (
        <div className="loader mono" aria-hidden="true">
          <span>{Scene ? "compiling shaders" : "warming up the core"}</span>
          <i />
        </div>
      ) : null}

      <main className="content">{children}</main>
    </>
  );
}
