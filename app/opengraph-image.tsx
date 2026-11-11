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
          background: "#f6f3ec",
          color: "#1a1814",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 1 }}>PSIT Kanpur · 2029</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, lineHeight: 1, letterSpacing: -2 }}>
            Udit Awasthi
          </div>
          <div style={{ fontSize: 34, marginTop: 28, color: "#4a453e" }}>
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
