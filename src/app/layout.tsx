import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import ThemeShell from "@/components/theme/ThemeShell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Portfolio`,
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="tsushima"){document.documentElement.classList.add("theme-tsushima");document.documentElement.dataset.theme="tsushima";}else{document.documentElement.classList.add("theme-victorian");document.documentElement.dataset.theme="victorian";}}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500;1,9..144,620&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Noto+Serif+JP:wght@400;600;700;900&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>
          <ThemeShell>{children}</ThemeShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
