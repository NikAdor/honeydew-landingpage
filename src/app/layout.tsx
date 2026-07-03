import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// Clean, modern sans-serif for the entire product surface.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HoneyDew — The digital marketplace for creators & educators",
  description:
    "HoneyDew is the digital marketplace where creators, teachers, marketers, and students buy and sell digital products. Join the waitlist.",
  keywords: [
    "digital marketplace",
    "creators",
    "teachers",
    "marketing",
    "students",
    "sell digital products",
  ],
  openGraph: {
    title: "HoneyDew — The digital marketplace for creators & educators",
    description:
      "The digital marketplace where creators, teachers, marketers, and students sell what they know.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-ink">{children}</body>
    </html>
  );
}
