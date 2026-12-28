import { ImageResponse } from "next/og";

export const alt = "Udit Awasthi — Portfolio";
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
          background: "#0B0C0E",
          color: "#F5F5F7",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#9A9CA5",
          }}
        >
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 72, letterSpacing: "-0.04em" }}>
            Udit Awasthi
          </div>
          <div style={{ fontSize: 30, color: "#9A9CA5", maxWidth: 860 }}>
            Full-stack & AI systems builder — pixels, APIs, and models.
          </div>
        </div>
      </div>
    ),
    size
  );
}
