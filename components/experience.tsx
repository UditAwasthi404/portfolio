"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

function motionAllowed() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function finePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function Experience({ children }: { children: ReactNode }) {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionAllowed()) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -88 },
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onMenu = (event: Event) => {
      const open = (event as CustomEvent<boolean>).detail;
      if (open) lenis.stop();
      else lenis.start();
    };
    window.addEventListener("portfolio-menu", onMenu);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((element) => {
        gsap.from(element, {
          y: 32,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    const tiltCleanups: Array<() => void> = [];
    if (finePointer()) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
        const onMove = (event: PointerEvent) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
          gsap.to(card, {
            rotateX: (0.5 - py) * 6,
            rotateY: (px - 0.5) * 8,
            transformPerspective: 900,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        tiltCleanups.push(() => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
      document.querySelectorAll<HTMLElement>("[data-animate]").forEach((element) => {
        const rect = element.getBoundingClientRect();
        const onScreen = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
        if (onScreen && getComputedStyle(element).opacity === "0") {
          gsap.set(element, { autoAlpha: 1, y: 0 });
        }
      });
    });

    return () => {
      window.removeEventListener("portfolio-menu", onMenu);
      tiltCleanups.forEach((cleanup) => cleanup());
      gsap.ticker.remove(tick);
      context.revert();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const node = cursor.current;
    if (!node || !motionAllowed() || !finePointer()) return;

    document.documentElement.classList.add("has-cursor");
    const xTo = gsap.quickTo(node, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.35, ease: "power3.out" });
    const scaleTo = gsap.quickTo(node, "scale", { duration: 0.3, ease: "power3.out" });
    gsap.set(node, { x: -40, y: -40, opacity: 0, scale: 1 });

    const onMove = (event: PointerEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      gsap.to(node, { opacity: 1, duration: 0.2, overwrite: "auto" });
    };
    const onOver = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      scaleTo(target.closest("a, button") ? 1.85 : 1);
    };
    const onLeave = () => {
      gsap.to(node, { opacity: 0, duration: 0.2, overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      {children}
      <div ref={cursor} className="cursor" aria-hidden="true" />
    </>
  );
}
