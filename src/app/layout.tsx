import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { siteConfig } from "@/lib/config";
import SiteShell from "@/components/site/SiteShell";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Udit Awasthi — Portfolio",
    template: `%s · ${siteConfig.name}`,
  },
  description: `${siteConfig.headline} ${siteConfig.summary}`,
  applicationName: "Udit Awasthi — Portfolio",
  authors: [{ name: siteConfig.name, url: siteConfig.github.url }],
  openGraph: {
    title: "Udit Awasthi — Portfolio",
    description: siteConfig.headline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Udit Awasthi — Portfolio",
    description: siteConfig.headline,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <body className={geistSans.className}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
