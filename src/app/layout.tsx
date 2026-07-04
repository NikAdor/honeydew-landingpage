import type { Metadata } from "next";
import { Inter, Urbanist } from "next/font/google";
import "./globals.css";

// Inter for body/UI text, Urbanist for display type (heading + counter).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HoneyDew — Unlock Top Marketing Talent",
  description:
    "HoneyDew is the marketing talent platform that puts top specialists one click away. Build your dream marketing team today.",
  openGraph: {
    title: "HoneyDew — Unlock Top Marketing Talent",
    description:
      "Top marketing talent you thought was out of reach — now just one click away.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${urbanist.variable}`}>
      <body>{children}</body>
    </html>
  );
}
