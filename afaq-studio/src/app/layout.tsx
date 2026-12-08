import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AFAQ Studio — Digital product & brand design",
    template: "%s — AFAQ Studio",
  },
  description:
    "AFAQ Studio is an independent digital studio designing and building brands, websites and products for ambitious teams.",
  authors: [{ name: "Afaq Ul Islam" }],
  keywords: [
    "AFAQ Studio",
    "digital studio",
    "product design",
    "web design",
    "brand identity",
    "Next.js",
  ],
  openGraph: {
    title: "AFAQ Studio — Digital product & brand design",
    description:
      "An independent digital studio designing and building brands, websites and products for ambitious teams.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1ea",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        id="top"
        className={`${sans.variable} ${serif.variable} bg-paper font-sans text-ink antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
