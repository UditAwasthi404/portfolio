import type { ReactNode } from "react";

export default function BatPageShell({ children }: { children: ReactNode }) {
  return <div className="got-page">{children}</div>;
}
