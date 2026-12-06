import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://afaqulislam.vercel.app";
const siteName = "Afaq Studio";
const siteTitle = "Afaq Studio | Professional Portfolio";
const siteDescription =
  "A clean, professional portfolio built with Next.js. Afaq Studio - modern web development, clean code, and stunning UI design.";

export const metadata: Metadata = {
  // Core
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  category: "technology",
  keywords: [
    "Afaq Studio",
    "Next.js",
    "React",
    "TypeScript",
    "Portfolio",
    "Web Development",
    "Professional",
    "Full-Stack Developer",
    "GIAIC",
  ],
  authors: [{ name: "Afaq Ul Islam", url: "https://github.com/afaqulislam" }],
  creator: siteName,
  publisher: siteName,
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },

  // Canonical + base
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },

  // Favicons & touch icons
  // (app/favicon.ico, app/icon.svg and app/apple-icon.png are auto-detected;
  // listed here explicitly for full control.)
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },

  // Progressive Web App
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black-translucent",
  },

  // Open Graph
  // (app/opengraph-image.tsx generates /opengraph-image.png, 1200x630)
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName,
    url: siteUrl,
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@afaqulislam",
  },

  // Search engine directives
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Site supports both dark (default) and light color schemes
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
