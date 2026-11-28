import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meiwildan-farrel.vercel.app"),
  title: "Meiwildan Muhammad Farrel — AI Developer & Web Builder",
  description:
    "Portfolio of Meiwildan Muhammad Farrel — AI Developer and Web Builder. Gold medalist, award-winning projects, and registered software contributions.",
  keywords: [
    "Meiwildan Muhammad Farrel",
    "AI Developer",
    "Web Developer",
    "Telkom University",
    "Portfolio",
  ],
  authors: [{ name: "Meiwildan Muhammad Farrel" }],
  openGraph: {
    title: "Meiwildan Muhammad Farrel — AI Developer & Web Builder",
    description:
      "Building AI-driven systems that learn, adapt, and create real impact.",
    type: "website",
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
      className={`${display.variable} ${body.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="bg-ink text-bone antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
