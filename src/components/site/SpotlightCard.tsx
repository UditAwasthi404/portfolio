import type { CSSProperties, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  style?: CSSProperties;
}

export default function SpotlightCard({
  children,
  className = "",
  style,
}: SpotlightCardProps) {
  return (
    <div className={`card flex flex-col ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
