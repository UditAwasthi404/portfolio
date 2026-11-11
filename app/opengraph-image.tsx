import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Udit Awasthi, CSE student at PSIT Kanpur, class of 2029. Building full-stack, real-time and AI agent systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0c0b0a",
          color: "#f3ecdf",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4, color: "#ff3b1f" }}>
          PSIT KANPUR · 2029
        </div>
        <div style={{ fontSize: 92, lineHeight: 0.9, letterSpacing: -3 }}>UDIT AWASTHI</div>
        <div style={{ fontSize: 32, maxWidth: 760, color: "#b7b0a4" }}>
          Building full-stack, real-time and AI agent systems.
        </div>
      </div>
    ),
    { ...size },
  );
}
