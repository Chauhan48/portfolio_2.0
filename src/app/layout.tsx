import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Anshit Chauhan // Retro Workstation Portfolio",
  description:
    "Anshit Chauhan — Software Developer & Backend Systems Engineer. Interactive VT-2026 Workstation & Pocket-VT26 Handheld Terminal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#1F1E1B] font-body text-dark-on-surface">
        {children}
      </body>
    </html>
  );
}
