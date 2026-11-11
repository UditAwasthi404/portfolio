"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";
import "lenis/dist/lenis.css";
import { onReady, stage } from "@/lib/stage";

gsap.registerPlugin(ScrollTrigger);

function allowMotion() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function finePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function Experience({ children }: { children: ReactNode }) {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancel = false;
    let cleanup = () => {};

    const start = () => {
      if (cancel || !allowMotion()) return;

      const lenis = new Lenis({
        lerp: 0.075,
        smoothWheel: true,
        syncTouch: false,
        anchors: { offset: -72 },
      });
      lenis.on("scroll", () => {
        stage.progress = lenis.scroll / Math.max(1, lenis.limit);
        ScrollTrigger.update();
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const onMenu = (event: Event) => {
        const open = (event as CustomEvent<boolean>).detail;
        if (open) lenis.stop();
        else lenis.start();
      };
      window.addEventListener("portfolio-menu", onMenu);

      const onPointer = (event: PointerEvent) => {
        stage.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
        stage.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      const context = gsap.context(() => {
        gsap.fromTo(
          "[data-split] .split-char",
          { yPercent: 120 },
          { yPercent: 0, duration: 1.05, stagger: 0.018, ease: "power4.out" },
        );
        gsap.from("[data-rise]", {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.08,
          delay: 0.35,
          ease: "power3.out",
        });
      });

      const media = gsap.matchMedia();
      media.add("(min-width: 900px)", () => {
        const pin = document.querySelector<HTMLElement>("[data-pin]");
        const track = document.querySelector<HTMLElement>("[data-track]");
        if (!pin || !track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      const tiltCleanups: Array<() => void> = [];
      if (finePointer()) {
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((node) => {
          const onMove = (event: PointerEvent) => {
            const rect = node.getBoundingClientRect();
            const x = event.clientX - (rect.left + rect.width / 2);
            const y = event.clientY - (rect.top + rect.height / 2);
            gsap.to(node, { x: x * 0.35, y: y * 0.35, duration: 0.35, ease: "power3.out" });
          };
          const onLeave = () => {
            gsap.to(node, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
          };
          node.addEventListener("pointermove", onMove);
          node.addEventListener("pointerleave", onLeave);
          tiltCleanups.push(() => {
            node.removeEventListener("pointermove", onMove);
            node.removeEventListener("pointerleave", onLeave);
          });
        });
      }

      void document.fonts.ready.then(() => ScrollTrigger.refresh());

      cleanup = () => {
        window.removeEventListener("portfolio-menu", onMenu);
        window.removeEventListener("pointermove", onPointer);
        tiltCleanups.forEach((fn) => fn());
        media.revert();
        context.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    if (!allowMotion()) return;
    onReady(start);

    return () => {
      cancel = true;
      cleanup();
    };
  }, []);

  useEffect(() => {
    const node = cursor.current;
    if (!node || !allowMotion() || !finePointer()) return;
    document.documentElement.classList.add("has-cursor");
    const xTo = gsap.quickTo(node, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(node, "y", { duration: 0.28, ease: "power3.out" });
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
      scaleTo(target.closest("a, button") ? 2.4 : 1);
    };
    const onLeave = () => gsap.to(node, { opacity: 0, duration: 0.2, overwrite: "auto" });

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
