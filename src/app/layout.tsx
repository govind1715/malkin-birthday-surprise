import type { Metadata } from "next";
import { Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import FairyDust from "@/components/FairyDust";
import FloatingHearts from "@/components/FloatingHearts";
import MusicPlayer from "@/components/MusicPlayer";
import ProgressBar from "@/components/ProgressBar";
import GoBackButton from "@/components/GoBackButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Happy Birthday Himadri ✨",
  description: "A magical journey just for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${dancingScript.variable} antialiased min-h-screen bg-black overflow-x-hidden`}
      >
        <FairyDust />
        <FloatingHearts />
        <MusicPlayer />
        <ProgressBar />
        <GoBackButton />
        {children}
      </body>
    </html>
  );
}
