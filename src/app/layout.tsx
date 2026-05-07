import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://a1mitigation.com"),
  title: "A1 Mitigation | Water, Mold, and Property Damage Restoration",
  description:
    "A1 Mitigation provides 24/7 Metro Atlanta water extraction, structural drying, mold remediation, fire and smoke damage, and restoration support.",
  openGraph: {
    title: "A1 Mitigation | 24/7 Metro Atlanta Damage Restoration",
    description:
      "Fast extraction, drying, and restoration support when water, fire, smoke, or mold damage cannot wait.",
    url: "https://a1mitigation.com",
    siteName: "A1 Mitigation",
    images: [
      {
        url: "/media/a1-hero-poster.jpg",
        width: 1280,
        height: 720,
        alt: "A1 Mitigation restoration equipment in a water-damaged property",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "A1 Mitigation | 24/7 Metro Atlanta Damage Restoration",
    description:
      "Water extraction, structural drying, mold remediation, and restoration support across Metro Atlanta.",
    images: ["/media/a1-hero-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
