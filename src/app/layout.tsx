import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "video-vc - Git for Video",
  description:
    "Version control, visual timeline diffs, and safe clip-level merge conflicts for Premiere Pro, DaVinci Resolve, and Final Cut Pro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="min-h-screen bg-[#121212] font-[family-name:var(--font-geist-sans),Inter,system-ui,sans-serif] text-[#f4f4f4] antialiased">
        {children}
      </body>
    </html>
  );
}
