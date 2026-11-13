import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { VictorianProvider } from "@/components/victorian/VictorianProvider";
import VictorianNav from "@/components/victorian/VictorianNav";
import VictorianFooter from "@/components/victorian/VictorianFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Victorian Estate Portfolio`,
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.role}. ${siteConfig.summary}`,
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <VictorianProvider>
          <div className="victorian-grain" aria-hidden="true" />
          <div className="victorian-vignette" aria-hidden="true" />
          <VictorianNav />
          <main className="vic-main">{children}</main>
          <VictorianFooter />
        </VictorianProvider>
      </body>
    </html>
  );
}
