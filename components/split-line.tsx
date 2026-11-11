export function SplitLine({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} data-split>
      {Array.from(text).map((char, index) => (
        <span key={`${char}-${index}`} className="split-clip">
          <span className="split-char">{char === " " ? "\u00a0" : char}</span>
        </span>
      ))}
    </span>
  );
}
