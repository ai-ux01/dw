import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { getSiteUrl } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ogDescription =
  "Transform how you show up online: fast sites, clear product UI, and demand programs anchored to analytics—with AI leverage where it earns speed and human review on what ships.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "DigitalSphere | Engineering, Design, SEO & Growth",
    template: "%s | DigitalSphere",
  },
  description:
    "Transform your digital presence with Next.js engineering, product UI, technical SEO, and performance marketing—AI-accelerated where it earns speed, always senior-reviewed, tied to metrics you already track.",
  keywords: [
    "Next.js development agency",
    "AI-accelerated web development",
    "product design",
    "technical SEO",
    "conversion-focused marketing",
    "Core Web Vitals",
  ],
  openGraph: {
    title: "DigitalSphere | Engineering, Design, SEO & Growth",
    description: ogDescription,
    type: "website",
    url: "/",
    siteName: "DigitalSphere",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DigitalSphere — Engineering, design, SEO & growth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DigitalSphere | Engineering, Design, SEO & Growth",
    description: ogDescription,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
