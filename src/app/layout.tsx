import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-1vt8.vercel.app"),
  title: "Udit Awasthi — I build stuff | SYSTEM//BOOT",
  description:
    "Udit Awasthi, full-stack builder from Kanpur. Scroll to boot a 3D processor: every module is a project, from AI agents and RAG to Kafka observability and a Redis clone in Rust.",
  openGraph: {
    title: "Udit Awasthi — SYSTEM//BOOT",
    description: "A portfolio you boot like a machine. Scroll to assemble the core.",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Udit Awasthi — SYSTEM//BOOT" },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
