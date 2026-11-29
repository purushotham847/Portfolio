import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Providers from '@/providers/ThemeProvider';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Purushotham BM | Full Stack AI Engineer",
  description:
    "Portfolio of Purushotham BM — Full Stack AI Engineer building end-to-end AI applications with deep learning, LLMs, and modern full-stack engineering.",
  keywords: [
    "Full Stack AI Engineer",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "LLMs",
    "RAG",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Django",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Purushotham BM" }],
  openGraph: {
    title: "Purushotham BM | Full Stack AI Engineer",
    description:
      "Full Stack AI Engineer building end-to-end AI applications with deep learning, LLMs, and production-grade full-stack systems.",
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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
          </Providers>
          </body>
    </html>
  );
}
