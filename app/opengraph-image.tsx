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
          background: "#050505",
          color: "#f2f2f2",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#cde7e9" }}>
          PSIT KANPUR · 2029
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -1 }}>
            Udit Awasthi
          </div>
          <div style={{ fontSize: 32, marginTop: 28, color: "#b9b9b9" }}>
            CSE student, class of 2029
          </div>
        </div>
        <div style={{ fontSize: 30, maxWidth: 860 }}>
          Building full-stack, real-time and AI agent systems.
        </div>
      </div>
    ),
    { ...size },
  );
}
