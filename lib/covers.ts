function hash(seed: string) {
  let value = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    value ^= seed.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function unit(seed: number) {
  const next = Math.imul(seed ^ (seed >>> 15), 2246822519) >>> 0;
  return (next % 10000) / 10000;
}

const palettes = [
  ["#ff3b1f", "#ffb199", "#2a120e"],
  ["#f2c14e", "#fff1d2", "#24180a"],
  ["#7aa2ff", "#d5e2ff", "#10131c"],
  ["#e7ff6a", "#f4ffd0", "#16180c"],
  ["#ff7ad9", "#ffd6f2", "#1c1016"],
  ["#5ee0c5", "#d8fff6", "#0d1816"],
  ["#ff8a3d", "#ffe0c8", "#1c120c"],
];

export function paintCover(canvas: HTMLCanvasElement, seed: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  const h = hash(seed);
  const palette = palettes[h % palettes.length];
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#100e0c";
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 4; i += 1) {
    const cx = unit(h + i * 17) * width;
    const cy = unit(h + i * 29) * height;
    const radius = width * (0.28 + unit(h + i * 41) * 0.45);
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, palette[i % 2]);
    gradient.addColorStop(1, "transparent");
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = palette[1];
  ctx.lineWidth = Math.max(2, width * 0.012);
  ctx.beginPath();
  const arcX = unit(h + 3) * width;
  const arcY = unit(h + 9) * height;
  ctx.arc(arcX, arcY, width * (0.22 + unit(h + 11) * 0.3), 0, Math.PI * (1.1 + unit(h + 5)));
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.fillStyle = palette[0];
  const band = unit(h + 21);
  ctx.save();
  ctx.translate(width * 0.5, height * 0.5);
  ctx.rotate((band - 0.5) * 0.9);
  ctx.fillRect(-width, -height * 0.04, width * 2, height * 0.08);
  ctx.restore();

  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#f3ecdf";
  for (let i = 0; i < 80; i += 1) {
    const x = unit(h + i * 13) * width;
    const y = unit(h + i * 19) * height;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
}
