import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { TsushimaProvider } from "@/components/tsushima/TsushimaContext";
import GuidingWindCanvas from "@/components/tsushima/GuidingWindCanvas";
import TsushimaNavbar from "@/components/tsushima/TsushimaNavbar";
import TsushimaFooter from "@/components/tsushima/TsushimaFooter";
import ThemeToggle from "@/components/site/ThemeToggle";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Ghost of Tsushima · Developer Chronicles`,
    template: `%s · ${siteConfig.name} — Ghost of Tsushima`,
  },
  description:
    "CSE student at PSIT Kanpur, class of 2029. Building full-stack, real-time and AI agent systems — Zynon, AgentOS, LiveScope, Kairos, TinyRedis, and more across Axiom, Tsushima, and Batman themes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Noto+Serif+JP:wght@400;600;700;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <TsushimaProvider>
          <GuidingWindCanvas />
          <div className="kurosawa-film-grain" aria-hidden="true" />
          <TsushimaNavbar />
          <main className="got-main">{children}</main>
          <TsushimaFooter />
          <ThemeToggle />
        </TsushimaProvider>
      </body>
    </html>
  );
}
