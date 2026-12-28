"use client";

import { useEffect, useRef, useState } from "react";

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  lineWidth: number;
}

interface Crumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  r: number;
}

interface LilyPad {
  x: number;
  y: number;
  r: number;
  angle: number;
  driftPhase: number;
  hasBlossom: boolean;
  blossomHue: "cream" | "rose";
  tint: string;
}

interface SpineNode {
  x: number;
  y: number;
}

interface Koi {
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
  speed: number;
  wanderTimer: number;
  size: number;
  swimPhase: number;
  wakeTimer: number;
  palette: "kohaku" | "sanke" | "platinum" | "vermilion";
  spine: SpineNode[];
}

const INITIAL_KOI = 6;
const MAX_KOI = 12;
const SEGMENTS = 10;

const PALETTES: Koi["palette"][] = [
  "kohaku",
  "vermilion",
  "platinum",
  "sanke",
  "kohaku",
  "platinum",
];

function createKoi(w: number, h: number, idx: number, x?: number, y?: number): Koi {
  const angle = Math.random() * Math.PI * 2;
  const kx = x ?? w * (0.18 + Math.random() * 0.64);
  const ky = y ?? h * (0.2 + Math.random() * 0.6);
  const size = 10.5 + Math.random() * 3.5;
  const segLen = size * 0.48;
  const spine: SpineNode[] = [];
  for (let i = 0; i < SEGMENTS; i++) {
    spine.push({
      x: kx - Math.cos(angle) * segLen * i,
      y: ky - Math.sin(angle) * segLen * i,
    });
  }
  return {
    x: kx,
    y: ky,
    angle,
    targetAngle: angle,
    speed: 0.58 + Math.random() * 0.22,
    wanderTimer: 70 + Math.random() * 140,
    size,
    swimPhase: Math.random() * Math.PI * 2,
    wakeTimer: Math.random() * 18,
    palette: PALETTES[idx % PALETTES.length],
    spine,
  };
}

export default function InteractivePondCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [koiCount, setKoiCount] = useState(INITIAL_KOI);
  const [rippleCount, setRippleCount] = useState(0);

  const stateRef = useRef<{
    w: number;
    h: number;
    ripples: Ripple[];
    crumbs: Crumb[];
    pads: LilyPad[];
    koi: Koi[];
    grain: HTMLCanvasElement | null;
    lastPointer: { x: number; y: number; time: number } | null;
    totalRipples: number;
  }>({
    w: 960,
    h: 400,
    ripples: [],
    crumbs: [],
    pads: [],
    koi: [],
    grain: null,
    lastPointer: null,
    totalRipples: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = stateRef.current;

    // Build reusable fine tactile paper/watercolor grain tile once
    function buildGrainTile() {
      const g = document.createElement("canvas");
      g.width = 160;
      g.height = 160;
      const gctx = g.getContext("2d");
      if (!gctx) return g;
      const img = gctx.createImageData(160, 160);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 128 + (Math.random() - 0.5) * 34;
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 15;
      }
      gctx.putImageData(img, 0, 0);
      return g;
    }

    function initScene(w: number, h: number) {
      state.grain = buildGrainTile();
      state.pads = [
        { x: 0.13, y: 0.24, r: 34, angle: 0.7, driftPhase: 0.3, hasBlossom: true, blossomHue: "cream", tint: "#4e7068" },
        { x: 0.20, y: 0.32, r: 22, angle: 2.2, driftPhase: 1.5, hasBlossom: false, blossomHue: "cream", tint: "#41615c" },
        { x: 0.16, y: 0.18, r: 16, angle: 4.1, driftPhase: 2.8, hasBlossom: false, blossomHue: "cream", tint: "#5a7c73" },
        { x: 0.84, y: 0.24, r: 38, angle: 3.6, driftPhase: 2.1, hasBlossom: false, blossomHue: "rose", tint: "#486862" },
        { x: 0.88, y: 0.35, r: 25, angle: 4.9, driftPhase: 0.8, hasBlossom: true, blossomHue: "rose", tint: "#57776f" },
        { x: 0.76, y: 0.77, r: 32, angle: 1.4, driftPhase: 3.4, hasBlossom: false, blossomHue: "cream", tint: "#456560" },
        { x: 0.82, y: 0.82, r: 19, angle: 5.1, driftPhase: 4.0, hasBlossom: true, blossomHue: "cream", tint: "#597970" },
        { x: 0.17, y: 0.78, r: 28, angle: 5.2, driftPhase: 4.6, hasBlossom: false, blossomHue: "cream", tint: "#4d6d67" },
        { x: 0.52, y: 0.14, r: 18, angle: 2.6, driftPhase: 5.2, hasBlossom: false, blossomHue: "cream", tint: "#52716b" },
      ];
      state.koi = Array.from({ length: INITIAL_KOI }, (_, i) => createKoi(w, h, i));
    }

    function resize() {
      if (!canvas || !wrap || !ctx) return;
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(280, Math.floor(rect.height));
      state.w = w;
      state.h = h;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (state.koi.length === 0) initScene(w, h);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    function angleDiff(a: number, b: number) {
      let diff = b - a;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      return diff;
    }

    function drawWaterBackdrop(w: number, h: number, t: number) {
      if (!ctx) return;
      // Rich Prussian blueprint-slate pond watercolor depth
      const base = ctx.createLinearGradient(0, 0, w * 0.25, h);
      base.addColorStop(0, "#152f4f");
      base.addColorStop(0.42, "#1c4062");
      base.addColorStop(0.85, "#193958");
      base.addColorStop(1, "#122a45");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Drifting sunlit caustic pools (Bao To hazy atmosphere)
      const cx1 = w * (0.28 + Math.sin(t * 0.00022) * 0.045);
      const cy1 = h * (0.30 + Math.cos(t * 0.00018) * 0.03);
      const pool1 = ctx.createRadialGradient(cx1, cy1, 10, cx1, cy1, w * 0.44);
      pool1.addColorStop(0, "rgba(182, 214, 224, 0.22)");
      pool1.addColorStop(0.48, "rgba(108, 156, 184, 0.09)");
      pool1.addColorStop(1, "rgba(21, 47, 79, 0)");
      ctx.fillStyle = pool1;
      ctx.fillRect(0, 0, w, h);

      const cx2 = w * (0.76 + Math.cos(t * 0.00019) * 0.035);
      const cy2 = h * (0.68 + Math.sin(t * 0.00024) * 0.035);
      const pool2 = ctx.createRadialGradient(cx2, cy2, 10, cx2, cy2, w * 0.36);
      pool2.addColorStop(0, "rgba(220, 226, 214, 0.15)");
      pool2.addColorStop(0.55, "rgba(96, 142, 168, 0.05)");
      pool2.addColorStop(1, "rgba(21, 47, 79, 0)");
      ctx.fillStyle = pool2;
      ctx.fillRect(0, 0, w, h);

      // Submerged fine blueprint drafting grid (Making Software touch)
      ctx.strokeStyle = "rgba(241, 238, 228, 0.048)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = 48; gx < w; gx += 48) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
      }
      for (let gy = 48; gy < h; gy += 48) {
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
      }
      ctx.stroke();

      // Soft submerged organic pebbles near edges
      const stones: [number, number, number, number][] = [
        [0.09, 0.86, 18, 13],
        [0.12, 0.90, 12, 9],
        [0.90, 0.16, 20, 14],
        [0.86, 0.12, 11, 8],
        [0.44, 0.88, 15, 10],
      ];
      for (const [sx, sy, rx, ry] of stones) {
        ctx.fillStyle = "rgba(10, 26, 46, 0.32)";
        ctx.beginPath();
        ctx.ellipse(sx * w, sy * h, rx, ry, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawKoi(k: Koi, t: number) {
      if (!ctx) return;
      const spine = k.spine;

      const widthAt = (i: number) => {
        const u = i / (SEGMENTS - 1);
        if (u < 0.16) return k.size * (0.48 + u * 2.1);
        return k.size * 0.82 * Math.pow(1 - u, 0.82);
      };

      const perp = (i: number) => {
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(SEGMENTS - 1, i + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const ln = Math.hypot(dx, dy) || 1;
        return { nx: -dy / ln, ny: dx / ln, tx: dx / ln, ty: dy / ln };
      };

      // Body color theme
      const bodyFill =
        k.palette === "vermilion"
          ? "#c85239"
          : k.palette === "platinum"
            ? "#ece8dc"
            : "#f2ece0";
      const patchFill =
        k.palette === "kohaku"
          ? "#c24432"
          : k.palette === "sanke"
            ? "#bf4a34"
            : k.palette === "vermilion"
              ? "#f0e8d6"
              : "#d6cab2";

      // 1) Soft submerged drop shadow offset slightly beneath the koi
      ctx.save();
      ctx.translate(6, 12);
      ctx.fillStyle = "rgba(7, 19, 36, 0.32)";
      ctx.beginPath();
      for (let i = 0; i < SEGMENTS; i++) {
        const p = perp(i);
        const w = widthAt(i) * 0.96;
        if (i === 0) ctx.moveTo(spine[i].x + p.nx * w, spine[i].y + p.ny * w);
        else ctx.lineTo(spine[i].x + p.nx * w, spine[i].y + p.ny * w);
      }
      for (let i = SEGMENTS - 1; i >= 0; i--) {
        const p = perp(i);
        const w = widthAt(i) * 0.96;
        ctx.lineTo(spine[i].x - p.nx * w, spine[i].y - p.ny * w);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2) Graceful translucent pectoral fins
      const headRef = perp(2);
      const finFlap = Math.sin(t * 0.005 + k.swimPhase) * 0.16;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(spine[2].x + headRef.nx * side * k.size * 0.45, spine[2].y + headRef.ny * side * k.size * 0.45);
        ctx.rotate(k.angle + side * (1.28 + finFlap));
        ctx.fillStyle = "rgba(244, 240, 232, 0.44)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(k.size * 0.85, side * k.size * 0.32, k.size * 0.98, side * k.size * 0.95);
        ctx.quadraticCurveTo(k.size * 0.28, side * k.size * 0.72, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 3) Sinuous fanned tail fin
      const tail = spine[SEGMENTS - 1];
      const tailRef = perp(SEGMENTS - 1);
      const tailAngle = Math.atan2(tailRef.ty, tailRef.tx);
      const wag = Math.sin(t * 0.0085 + k.swimPhase) * 0.22;
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tailAngle + wag);
      ctx.fillStyle = "rgba(244, 240, 232, 0.56)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(k.size * 0.65, -k.size * 0.72, k.size * 1.15, -k.size * 0.56);
      ctx.quadraticCurveTo(k.size * 0.72, 0, k.size * 1.15, k.size * 0.56);
      ctx.quadraticCurveTo(k.size * 0.65, k.size * 0.72, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4) Smooth continuous sinuous body contour
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < SEGMENTS; i++) {
        const p = perp(i);
        const w = widthAt(i);
        if (i === 0) ctx.moveTo(spine[i].x + p.nx * w, spine[i].y + p.ny * w);
        else ctx.lineTo(spine[i].x + p.nx * w, spine[i].y + p.ny * w);
      }
      for (let i = SEGMENTS - 1; i >= 0; i--) {
        const p = perp(i);
        const w = widthAt(i);
        ctx.lineTo(spine[i].x - p.nx * w, spine[i].y - p.ny * w);
      }
      ctx.closePath();
      ctx.fillStyle = bodyFill;
      ctx.fill();

      // Clip markings cleanly inside koi silhouette
      ctx.clip();
      ctx.fillStyle = patchFill;
      ctx.beginPath();
      ctx.ellipse(spine[1].x, spine[1].y, k.size * 0.68, k.size * 0.48, k.angle, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(spine[4].x, spine[4].y, k.size * 0.75, k.size * 0.42, k.angle + 0.3, 0, Math.PI * 2);
      ctx.fill();
      if (k.palette === "sanke") {
        ctx.fillStyle = "#1b2838";
        ctx.beginPath();
        ctx.arc(spine[3].x, spine[3].y + 2, k.size * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(spine[6].x, spine[6].y - 1, k.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
      }
      // Faint dorsal fin highlight line running along spine
      ctx.strokeStyle = "rgba(255, 252, 244, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(spine[1].x, spine[1].y);
      for (let i = 2; i < SEGMENTS - 2; i++) ctx.lineTo(spine[i].x, spine[i].y);
      ctx.stroke();
      ctx.restore();

      // Subtle pinpoint eyes on head
      const hRef = perp(0);
      ctx.fillStyle = "#142640";
      ctx.beginPath();
      ctx.arc(spine[0].x + hRef.nx * k.size * 0.32, spine[0].y + hRef.ny * k.size * 0.32, 1.05, 0, Math.PI * 2);
      ctx.arc(spine[0].x - hRef.nx * k.size * 0.32, spine[0].y - hRef.ny * k.size * 0.32, 1.05, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawLilyPad(pad: LilyPad, w: number, h: number, t: number) {
      if (!ctx) return;
      const px = pad.x * w + Math.sin(t * 0.00045 + pad.driftPhase) * 4;
      const py = pad.y * h + Math.cos(t * 0.0004 + pad.driftPhase) * 3;
      const rot = pad.angle + Math.sin(t * 0.00028 + pad.driftPhase) * 0.045;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);

      ctx.fillStyle = "rgba(7, 20, 38, 0.30)";
      ctx.beginPath();
      ctx.arc(4, 6, pad.r, 0.24, Math.PI * 2 - 0.24);
      ctx.lineTo(4, 6);
      ctx.closePath();
      ctx.fill();

      const grad = ctx.createRadialGradient(-pad.r * 0.22, -pad.r * 0.2, 2, 0, 0, pad.r);
      grad.addColorStop(0, "#688c82");
      grad.addColorStop(1, pad.tint);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, pad.r, 0.24, Math.PI * 2 - 0.24);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(242, 238, 228, 0.19)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = 0.52 + i * 0.68;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * pad.r * 0.82, Math.sin(a) * pad.r * 0.82);
        ctx.stroke();
      }

      if (pad.hasBlossom) {
        const petalOuter = pad.blossomHue === "rose" ? "#e8d2cb" : "#f3eee3";
        const petalInner = pad.blossomHue === "rose" ? "#d59d93" : "#e7decb";
        for (let p = 0; p < 8; p++) {
          ctx.save();
          ctx.rotate((p * Math.PI) / 4);
          ctx.fillStyle = petalOuter;
          ctx.beginPath();
          ctx.ellipse(6.5, 0, 6.2, 2.7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        for (let p = 0; p < 6; p++) {
          ctx.save();
          ctx.rotate((p * Math.PI) / 3 + 0.25);
          ctx.fillStyle = petalInner;
          ctx.beginPath();
          ctx.ellipse(4, 0, 4.2, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.fillStyle = "#d9a452";
        ctx.beginPath();
        ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    let raf = 0;

    function tick(t: number) {
      if (!ctx) return;
      const { w, h } = state;

      drawWaterBackdrop(w, h, t);

      // Update & draw koi beneath ripples & pads
      for (const k of state.koi) {
        if (!reduceMotion) {
          let targetCrumb: Crumb | null = null;
          let bestDist = 290;
          for (const c of state.crumbs) {
            const dist = Math.hypot(c.x - k.x, c.y - k.y);
            if (dist < bestDist) {
              bestDist = dist;
              targetCrumb = c;
            }
          }

          if (targetCrumb) {
            k.targetAngle = Math.atan2(targetCrumb.y - k.y, targetCrumb.x - k.x);
            if (bestDist < k.size + 8) {
              const idx = state.crumbs.indexOf(targetCrumb);
              if (idx !== -1) state.crumbs.splice(idx, 1);
              state.ripples.push({
                x: k.x,
                y: k.y,
                r: 3,
                maxR: 34,
                alpha: 0.44,
                lineWidth: 1,
              });
            }
          } else {
            k.wanderTimer -= 1;
            if (k.wanderTimer <= 0) {
              k.wanderTimer = 85 + Math.random() * 170;
              k.targetAngle += (Math.random() - 0.5) * 1.45;
            }
          }

          const margin = 58;
          if (k.x < margin) k.targetAngle = 0;
          if (k.x > w - margin) k.targetAngle = Math.PI;
          if (k.y < margin) k.targetAngle = Math.PI / 2;
          if (k.y > h - margin) k.targetAngle = -Math.PI / 2;

          k.angle += angleDiff(k.angle, k.targetAngle) * (targetCrumb ? 0.055 : 0.02);
          const sp = targetCrumb ? k.speed * 1.65 : k.speed;
          k.x += Math.cos(k.angle) * sp;
          k.y += Math.sin(k.angle) * sp;

          // Propagate sinuous spine chain
          const segLen = k.size * 0.48;
          k.spine[0].x = k.x;
          k.spine[0].y = k.y;
          for (let i = 1; i < SEGMENTS; i++) {
            const prev = k.spine[i - 1];
            const cur = k.spine[i];
            const sway = Math.sin(t * 0.008 + k.swimPhase - i * 0.62) * (i * 0.11);
            const dx = cur.x - prev.x;
            const dy = cur.y - prev.y;
            const ang = Math.atan2(dy, dx) + sway * 0.04;
            cur.x = prev.x + Math.cos(ang) * segLen;
            cur.y = prev.y + Math.sin(ang) * segLen;
          }

          k.wakeTimer -= 1;
          if (k.wakeTimer <= 0) {
            k.wakeTimer = targetCrumb ? 15 : 28;
            state.ripples.push({
              x: k.x,
              y: k.y,
              r: 4,
              maxR: 28,
              alpha: 0.18,
              lineWidth: 0.85,
            });
          }
        }
        drawKoi(k, t);
      }

      // Draw & update expanding water ripples
      for (let i = state.ripples.length - 1; i >= 0; i--) {
        const rp = state.ripples[i];
        if (!reduceMotion) {
          rp.r += 0.92;
          rp.alpha *= 0.976;
        }
        ctx.strokeStyle = `rgba(242, 238, 228, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = rp.lineWidth;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.r >= rp.maxR || rp.alpha < 0.015) state.ripples.splice(i, 1);
      }

      // Floating pellets/crumbs
      for (let i = state.crumbs.length - 1; i >= 0; i--) {
        const c = state.crumbs[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vx *= 0.96;
        c.vy *= 0.96;
        c.life -= 0.0018;
        ctx.fillStyle = `rgba(244, 232, 198, ${Math.min(1, c.life * 2).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        if (c.life <= 0) state.crumbs.splice(i, 1);
      }

      // Lily pads floating on top of water & koi
      for (const pad of state.pads) {
        drawLilyPad(pad, w, h, t);
      }

      // Soft atmospheric hazy vignette
      const vignette = ctx.createRadialGradient(
        w * 0.5, h * 0.5, Math.min(w, h) * 0.3,
        w * 0.5, h * 0.5, Math.max(w, h) * 0.72
      );
      vignette.addColorStop(0, "rgba(18, 38, 66, 0)");
      vignette.addColorStop(1, "rgba(10, 23, 42, 0.36)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      // Subtle tactile paper grain overlay
      if (state.grain) {
        const pattern = ctx.createPattern(state.grain, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
        }
      }

      // Occasional soft raindrop ripple
      if (!reduceMotion && state.ripples.length < 18 && Math.random() < 0.011) {
        state.ripples.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 2,
          maxR: 42 + Math.random() * 44,
          alpha: 0.24,
          lineWidth: 0.85,
        });
      }

      if (!reduceMotion) raf = window.requestAnimationFrame(tick);
    }

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  function getPoint(event: React.MouseEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function spawnRipple(x: number, y: number, strong = false) {
    const state = stateRef.current;
    state.ripples.push({
      x, y,
      r: strong ? 4 : 2,
      maxR: strong ? 96 : 42,
      alpha: strong ? 0.52 : 0.22,
      lineWidth: strong ? 1.3 : 0.85,
    });
    if (strong) {
      state.ripples.push({ x, y, r: 1, maxR: 56, alpha: 0.34, lineWidth: 0.9 });
      state.totalRipples += 1;
      setRippleCount(state.totalRipples);
    }
  }

  function handleMove(event: React.MouseEvent<HTMLCanvasElement>) {
    const p = getPoint(event);
    setCoords({ x: Math.round(p.x), y: Math.round(p.y) });
    const now = performance.now();
    const last = stateRef.current.lastPointer;
    if (!last || (now - last.time > 90 && Math.hypot(p.x - last.x, p.y - last.y) > 20)) {
      spawnRipple(p.x, p.y, false);
      stateRef.current.lastPointer = { x: p.x, y: p.y, time: now };
    }
  }

  function handleClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const p = getPoint(event);
    spawnRipple(p.x, p.y, true);
    for (let i = 0; i < 3; i++) {
      stateRef.current.crumbs.push({
        x: p.x + (Math.random() - 0.5) * 14,
        y: p.y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        life: 1,
        r: 2 + Math.random() * 1.4,
      });
    }
  }

  function handleDoubleClick(event: React.MouseEvent<HTMLCanvasElement>) {
    const state = stateRef.current;
    if (state.koi.length >= MAX_KOI) return;
    const p = getPoint(event);
    state.koi.push(createKoi(state.w, state.h, state.koi.length, p.x, p.y));
    spawnRipple(p.x, p.y, true);
    setKoiCount(state.koi.length);
  }

  return (
    <figure className="plate-frame overflow-hidden bg-[var(--color-surface)]">
      <div
        ref={wrapRef}
        className="relative h-[300px] w-full cursor-crosshair select-none sm:h-[360px] md:h-[400px]"
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          onMouseMove={handleMove}
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          aria-label="Interactive koi pond canvas — click to create ripples and feed koi, double-click to release a koi"
        />

        <span
          className="pointer-events-none absolute top-3 left-3 font-mono text-[0.62rem] tracking-[0.1em] text-[#f4efe4]/55"
          aria-hidden="true"
        >
          + 00,00
        </span>
        <span
          className="pointer-events-none absolute top-3 right-3 font-mono text-[0.62rem] tracking-[0.1em] text-[#f4efe4]/65"
          aria-hidden="true"
        >
          X:{String(coords.x).padStart(3, "0")} Y:{String(coords.y).padStart(3, "0")}
        </span>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-hairline)] bg-[var(--color-surface)] px-4 py-2.5 font-mono text-[0.65rem] tracking-[0.08em] uppercase text-[var(--color-faint)]">
        <span>
          <span className="text-[var(--color-blueprint)]">Fig. 00</span> — Interactive
          koi pond · click to ripple &amp; feed, double-click to add a koi
        </span>
        <span>
          Koi: {String(koiCount).padStart(2, "0")} · Ripples:{" "}
          {String(rippleCount).padStart(2, "0")}
        </span>
      </figcaption>
    </figure>
  );
}
