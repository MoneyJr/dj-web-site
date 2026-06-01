import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AudioPlayer } from "@/components/player/AudioPlayer";

export const metadata: Metadata = {
  title: "BEATFLOW — DJ Platform & Event Discovery",
  description:
    "Discover the underground. Find DJs, events, and venues. Your gateway to the nightlife scene.",
  keywords: ["DJ", "techno", "events", "concerts", "nightlife", "electronic music"],
  openGraph: {
    title: "BEATFLOW — DJ Platform & Event Discovery",
    description: "Discover the underground. Find DJs, events, and venues.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050507] text-slate-200 antialiased">
        <Navbar />
        <main className="pt-[65px]">{children}</main>
        <Footer />
        <AudioPlayer />
      </body>
    </html>
  );
}
