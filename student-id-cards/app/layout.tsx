import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const openSans = localFont({
  src: [
    {
      path: "./fonts/OpenSans-Variable.woff2",
      weight: "300 800",
      style: "normal",
    },
    {
      path: "./fonts/OpenSans-VariableItalic.woff2",
      weight: "300 800",
      style: "italic",
    },
  ],
  variable: "--font-open-sans",
  display: "swap",
});

const description =
  "GIAIC student identity card registry (Assignment 04) — an official Governor Sindh Initiative card design with search, filters, flip, print and PNG export.";

export const metadata: Metadata = {
  metadataBase: new URL("https://student-id-cards.vercel.app"),
  title: {
    default: "Student Identity Cards — GIAIC Assignment 04",
    template: "%s · GIAIC Student Identity Cards",
  },
  description,
  applicationName: "GIAIC Student Identity Registry",
  authors: [{ name: "Afaq Ul Islam" }],
  creator: "Afaq Ul Islam",
  publisher: "Afaq Ul Islam",
  keywords: [
    "GIAIC",
    "GIAIC Assignment 04",
    "Governor Sindh Initiative",
    "Kamran Khan Tessori",
    "student identity card",
    "ID card",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Afaq Ul Islam",
  ],
  category: "education",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Student Identity Cards — GIAIC Assignment 04",
    description,
    type: "website",
    url: "/",
    siteName: "GIAIC Student Identity Registry",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Identity Cards — GIAIC Assignment 04",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
