import type { Metadata, Viewport } from "next";
import { Inter_Tight, Syne } from "next/font/google";
import { description, name } from "@/lib/content";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-text",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: name,
    template: `%s · ${name}`,
  },
  description,
  applicationName: name,
  authors: [{ name, url: "https://github.com/UditAwasthi404" }],
  creator: name,
  openGraph: {
    title: name,
    description,
    type: "website",
    locale: "en_US",
    siteName: name,
  },
  twitter: {
    card: "summary_large_image",
    title: name,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0c0b0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} ${syne.variable} h-full antialiased`}>
      <body className="min-h-full bg-bg font-sans text-fg">
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
