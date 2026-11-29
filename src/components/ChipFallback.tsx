// Static, zero-JS chip illustration for browsers without WebGL.
export default function ChipFallback() {
  const cells = Array.from({ length: 64 }, (_, i) => i);
  const mods = [
    [40, 150, "#ff4d6d"],
    [440, 150, "#a78bfa"],
    [240, 30, "#22d3ee"],
    [40, 330, "#fb923c"],
    [440, 330, "#34d399"],
    [240, 450, "#facc15"],
  ] as const;
  return (
    <svg className="fallback" viewBox="0 0 600 560" role="img" aria-label="Illustration of a processor with six project modules">
      <rect x="10" y="10" width="580" height="540" rx="18" fill="#0a0c11" stroke="#1e2633" />
      {mods.map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <line x1="300" y1="280" x2={x + 60} y2={y + 40} stroke={c} strokeOpacity="0.5" strokeWidth="3" />
          <rect x={x} y={y} width="120" height="80" rx="6" fill="#10131a" stroke={c} strokeWidth="2" />
        </g>
      ))}
      <g transform="translate(220 200)">
        {cells.map((i) => (
          <rect key={i} x={(i % 8) * 20} y={Math.floor(i / 8) * 20} width="16" height="16" fill={i % 7 === 0 ? "#22d3ee" : "#161b24"} />
        ))}
      </g>
    </svg>
  );
}
