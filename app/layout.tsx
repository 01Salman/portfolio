import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const display = Sora({ subsets: ["latin"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const url = process.env.NEXT_PUBLIC_SITE_URL ?? "https://salmansohoz.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: `${site.name} | ${site.title}`,
  icons: { icon: "/sr-network-logo.svg", shortcut: "/sr-network-logo.svg", apple: "/sr-network-logo.svg" },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, type: "website", url },
  twitter: { card: "summary", title: site.name, description: site.tagline },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} dark`} suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
