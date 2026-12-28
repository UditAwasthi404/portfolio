"use client";

import { useState } from "react";

/**
 * Interactive cubic Bézier drafting plate inspired by Making Software's live diagrams.
 * Pure SVG geometry + plain range sliders — zero icons.
 */
export default function BezierSpecimen() {
  const [x1, setX1] = useState(0.22);
  const [y1, setY1] = useState(0.92);
  const [x2, setX2] = useState(0.36);
  const [y2, setY2] = useState(1.0);

  const w = 320;
  const h = 210;
  const pad = 28;
  const innerW = w - pad * 2;
  const innerH = h - pad * 2;

  const px = (x: number) => pad + x * innerW;
  const py = (y: number) => pad + (1 - y) * innerH;

  const p0 = { x: px(0), y: py(0) };
  const p1 = { x: px(x1), y: py(y1) };
  const p2 = { x: px(x2), y: py(y2) };
  const p3 = { x: px(1), y: py(1) };

  const curveD = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;

  const presets: { label: string; vals: [number, number, number, number] }[] = [
    { label: "Editorial", vals: [0.22, 0.92, 0.36, 1.0] },
    { label: "Mechanical", vals: [0.4, 0.0, 0.2, 1.0] },
    { label: "Linear", vals: [0.25, 0.25, 0.75, 0.75] },
  ];

  return (
    <figure className="plate-frame bg-[var(--color-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-hairline)] px-4 py-2.5 font-mono text-[0.65rem] tracking-[0.09em] uppercase">
        <span className="text-[var(--color-blueprint)]">Fig. 07 — Motion Curve</span>
        <div className="flex items-center gap-3 text-[var(--color-faint)]">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setX1(preset.vals[0]);
                setY1(preset.vals[1]);
                setX2(preset.vals[2]);
                setY2(preset.vals[3]);
              }}
              className="cursor-pointer transition-colors hover:text-[var(--color-blueprint)]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-auto w-full"
          role="img"
          aria-label="Interactive cubic Bézier easing curve diagram"
        >
          {/* Drafting paper grid inside SVG */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <g key={t}>
              <line
                x1={px(t)}
                y1={pad}
                x2={px(t)}
                y2={h - pad}
                stroke="rgba(22,58,112,0.1)"
                strokeWidth="1"
              />
              <line
                x1={pad}
                y1={py(t)}
                x2={w - pad}
                y2={py(t)}
                stroke="rgba(22,58,112,0.1)"
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Linear diagonal guide */}
          <line
            x1={p0.x}
            y1={p0.y}
            x2={p3.x}
            y2={p3.y}
            stroke="rgba(22,58,112,0.22)"
            strokeDasharray="3 4"
            strokeWidth="1"
          />

          {/* Tangent handle arms */}
          <line
            x1={p0.x}
            y1={p0.y}
            x2={p1.x}
            y2={p1.y}
            stroke="#b83728"
            strokeWidth="1.2"
          />
          <line
            x1={p3.x}
            y1={p3.y}
            x2={p2.x}
            y2={p2.y}
            stroke="#b83728"
            strokeWidth="1.2"
          />

          {/* Curve */}
          <path d={curveD} fill="none" stroke="#163a70" strokeWidth="2.2" />

          {/* Endpoints */}
          <circle cx={p0.x} cy={p0.y} r="3.5" fill="#163a70" />
          <circle cx={p3.x} cy={p3.y} r="3.5" fill="#163a70" />

          {/* Control points */}
          <circle cx={p1.x} cy={p1.y} r="4.5" fill="#f5f2ea" stroke="#b83728" strokeWidth="1.8" />
          <circle cx={p2.x} cy={p2.y} r="4.5" fill="#f5f2ea" stroke="#b83728" strokeWidth="1.8" />

          {/* Axis labels */}
          <text x={pad} y={h - 9} fontSize="8.5" fill="#7c7971" fontFamily="monospace">
            t = 0.0
          </text>
          <text
            x={w - pad}
            y={h - 9}
            fontSize="8.5"
            fill="#7c7971"
            fontFamily="monospace"
            textAnchor="end"
          >
            t = 1.0
          </text>
          <text
            x={pad - 6}
            y={pad + 4}
            fontSize="8.5"
            fill="#7c7971"
            fontFamily="monospace"
            textAnchor="end"
          >
            1
          </text>
          <text
            x={pad - 6}
            y={h - pad + 3}
            fontSize="8.5"
            fill="#7c7971"
            fontFamily="monospace"
            textAnchor="end"
          >
            0
          </text>
        </svg>

        <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2 border-t border-[var(--color-hairline)] pt-3 font-mono text-[0.66rem] text-[var(--color-muted)]">
          <label className="flex flex-col gap-1">
            <span>P1 ({x1.toFixed(2)}, {y1.toFixed(2)})</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={x1}
              onChange={(e) => setX1(Number(e.target.value))}
              className="accent-[var(--color-blueprint)]"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span>P2 ({x2.toFixed(2)}, {y2.toFixed(2)})</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={x2}
              onChange={(e) => setX2(Number(e.target.value))}
              className="accent-[var(--color-blueprint)]"
            />
          </label>
        </div>
      </div>

      <figcaption className="border-t border-[var(--color-hairline)] px-4 py-2 font-mono text-[0.63rem] text-[var(--color-faint)]">
        cubic-bezier({x1.toFixed(2)}, {y1.toFixed(2)}, {x2.toFixed(2)}, {y2.toFixed(2)})
      </figcaption>
    </figure>
  );
}
