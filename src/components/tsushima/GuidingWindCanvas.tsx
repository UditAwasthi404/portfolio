"use client";

import React, { useEffect, useRef } from "react";
import { useTsushima, type SeasonFoliage } from "./TsushimaContext";

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  color: string;
  alpha: number;
  kind: "leaf" | "ember" | "windline";
  length?: number;
}

const FOLIAGE_PALETTES: Record<SeasonFoliage, string[]> = {
  autumn: ["#c82829", "#a4161a", "#e03c31", "#d9534f", "#e2b857"],
  ginkgo: ["#e2b857", "#f4c430", "#d4a017", "#ffdf70", "#c99700"],
  sakura: ["#f4b8c8", "#e890a8", "#ffd1dc", "#d97b93", "#fff0f5"],
  ash: ["#d8d2c5", "#9e988e", "#6e6a63", "#c82829", "#b0a99f"],
};

export default function GuidingWindCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { foliage, windGustActive } = useTsushima();
  const gustRef = useRef(windGustActive);
  const foliageRef = useRef(foliage);

  useEffect(() => {
    gustRef.current = windGustActive;
  }, [windGustActive]);

  useEffect(() => {
    foliageRef.current = foliage;
  }, [foliage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const pickColor = () => {
      const palette =
        FOLIAGE_PALETTES[foliageRef.current] || FOLIAGE_PALETTES.autumn;
      return palette[Math.floor(Math.random() * palette.length)];
    };

    const particles: LeafParticle[] = [];
    const totalLeaves = 42;
    const totalWindLines = 14;

    for (let i = 0; i < totalLeaves; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0.7 + Math.random() * 1.4,
        vy: 0.35 + Math.random() * 0.85,
        size: 4 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.04,
        swayPhase: Math.random() * Math.PI * 2,
        color: pickColor(),
        alpha: 0.35 + Math.random() * 0.55,
        kind: i % 5 === 0 ? "ember" : "leaf",
      });
    }

    for (let i = 0; i < totalWindLines; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 3.5 + Math.random() * 3.5,
        vy: -0.2 + Math.random() * 0.4,
        size: 1,
        rotation: 0,
        vRot: 0,
        swayPhase: Math.random() * Math.PI * 2,
        color: "rgba(236, 229, 213, 0.18)",
        alpha: 0.12 + Math.random() * 0.16,
        kind: "windline",
        length: 90 + Math.random() * 160,
      });
    }

    let tick = 0;

    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const isGust = gustRef.current;
      const speedMult = isGust ? 4.4 : 1;

      for (const p of particles) {
        p.swayPhase += 0.025 * speedMult;
        p.x += p.vx * speedMult + Math.cos(p.swayPhase) * 0.45;
        p.y += p.vy * (isGust ? 1.4 : 1) + Math.sin(p.swayPhase) * 0.4;
        p.rotation += p.vRot * speedMult;

        if (p.x > width + 200) {
          p.x = -180;
          p.y = Math.random() * height;
          if (p.kind !== "windline") p.color = pickColor();
        }
        if (p.y > height + 60) {
          p.y = -40;
          p.x = Math.random() * width;
        } else if (p.y < -60) {
          p.y = height + 40;
        }

        ctx.save();
        if (p.kind === "windline") {
          const lineAlpha = isGust
            ? Math.min(0.55, p.alpha * 2.8)
            : p.alpha * 0.55;
          const len = (p.length || 120) * (isGust ? 1.85 : 1);
          const grad = ctx.createLinearGradient(p.x, p.y, p.x + len, p.y - 8);
          grad.addColorStop(0, "rgba(236, 229, 213, 0)");
          grad.addColorStop(0.5, `rgba(236, 229, 213, ${lineAlpha})`);
          grad.addColorStop(1, "rgba(236, 229, 213, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = isGust ? 1.6 : 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.quadraticCurveTo(
            p.x + len * 0.5,
            p.y + Math.sin(tick + p.swayPhase) * 14,
            p.x + len,
            p.y - 6
          );
          ctx.stroke();
        } else if (p.kind === "ember") {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#e2b857";
          ctx.shadowColor = "#e2b857";
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;

          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(
            p.size * 0.85,
            -p.size * 0.3,
            p.size * 0.4,
            p.size
          );
          ctx.quadraticCurveTo(0, p.size * 0.5, -p.size * 0.4, p.size);
          ctx.quadraticCurveTo(-p.size * 0.85, -p.size * 0.3, 0, -p.size);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="guiding-wind-canvas"
      aria-hidden="true"
    />
  );
}
