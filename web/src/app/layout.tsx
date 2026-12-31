// The frame around every page: fonts, header, footer and search details.

import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

// Plus Jakarta Sans, the same font file today's site uses.
const jakarta = localFont({
  src: "./fonts/jakarta.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.headline}`,
    template: `%s | ${site.name}`,
  },
  description:
    "WebHub Apps is an independent app studio founded by Nicolas Zapater-Lamadrid, bringing human creativity and AI together.",
  authors: [{ name: site.founder, url: site.founderPage }],
  icons: { icon: "/mark.svg" },
  // The skeleton has placeholder pages, so it asks search engines not to list it.
  // Switch this to index: true at launch (Milestone 10).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-svh font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-midnight"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto w-[min(87%,1440px)]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
