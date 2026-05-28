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
  title: "AprilTwenty Portfolio",
  description:
    "Backend-focused full-stack developer portfolio built with Next.js and TailwindCSS.",

  openGraph: {
    title: "AprilTwenty Portfolio",
    description:
      "Backend-focused full-stack developer portfolio built with Next.js and TailwindCSS.",
    images: ["/preview.png"],
  },

  twitter: {
    card: "summary_large_image",
    title: "AprilTwenty Portfolio",
    description:
      "Backend-focused full-stack developer portfolio built with Next.js and TailwindCSS.",
    images: ["/preview.png"],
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
      <body className="min-h-full flex flex-col bg-[#0a0a0a] text-white">{children}</body>
    </html>
  );
}
