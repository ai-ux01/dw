import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://avi.hr"),
  title: {
    default: "AVISOFT — AI-Powered Workforce, Payroll & Compliance Platform",
    template: "%s | AVISOFT",
  },
  description:
    "AI-first workforce, payroll & compliance infrastructure for modern businesses. Automate HRMS, payroll, KYC APIs, and statutory compliance — built in India, engineered for the world.",
  keywords: [
    "payroll software India",
    "AI payroll platform",
    "HRMS software",
    "KYC API India",
    "workforce automation",
    "compliance automation",
    "enterprise HR platform",
  ],
  authors: [{ name: "AVI HR Software Pvt. Ltd." }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://avi.hr",
    siteName: "AVISOFT",
    title: "AVISOFT — AI-Powered Workforce Infrastructure",
    description:
      "Run payroll, compliance & workforce operations on autopilot. Enterprise-grade AI platform for modern businesses.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AVISOFT — AI Workforce Infrastructure",
    description: "Payroll, HRMS, KYC & compliance — on autopilot.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/favicon.svg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
