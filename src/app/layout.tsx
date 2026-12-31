import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { PERSONAL_INFO } from "../data/portfolioData";
import { siteUrl } from "../lib/site";
import Analytics from "../components/Analytics";
import "./globals.css";

const sansFont = Geist({
  variable: "--nf-sans",
  subsets: ["latin"],
  display: "swap",
});

const serifFont = Instrument_Serif({
  variable: "--nf-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "400",
  display: "swap",
});

const monoFont = Geist_Mono({
  variable: "--nf-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  authors: [{ name: PERSONAL_INFO.name, url: siteUrl }],
  creator: PERSONAL_INFO.name,
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${serifFont.variable} ${monoFont.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
