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
  title: "RAMPRAKASH R - C/C++ Developer Portfolio",
  description:
    "Portfolio of RAMPRAKASH R, a C/C++ intermediate student passionate about competitive programming, data structures, and algorithmic problem-solving.",
  keywords:
    "C++, C, Python, Java, Programming, Portfolio, Competitive Programming, DSA",
  openGraph: {
    title: "RAMPRAKASH R - Portfolio",
    description: "C/C++ Developer Portfolio with Projects and Skills",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
