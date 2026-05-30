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
  title: "S.U.R.Y.A — India's AI-Powered Solar Intelligence Platform",
  description:
    "Plan. Finance. Install. Optimize. S.U.R.Y.A transforms India's solar buying journey with AI-powered assessments, instant proposals, financing insights, and installer marketplace.",
  keywords: [
    "solar energy India",
    "rooftop solar",
    "solar calculator",
    "solar subsidy India",
    "solar financing",
    "AI solar platform",
    "SURYA solar",
  ],
  openGraph: {
    title: "S.U.R.Y.A — India's AI-Powered Solar Intelligence Platform",
    description:
      "The intelligence layer for India's solar economy. Plan, finance, install and optimize solar — powered by AI.",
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
      <body className="min-h-full flex flex-col bg-white">{children}</body>
    </html>
  );
}
