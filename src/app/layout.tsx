import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Aarav Mehta — Full-Stack Engineer & Interface Designer",
  description:
    "Portfolio of Aarav Mehta, a full-stack engineer crafting performant, design-led web products with Next.js, TypeScript, and a love for motion.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React Engineer",
    "Portfolio",
    "GSAP",
    "Interface Design",
  ],
  authors: [{ name: "Aarav Mehta" }],
  openGraph: {
    title: "Aarav Mehta — Full-Stack Engineer",
    description:
      "Crafting performant, design-led web products with Next.js, TypeScript, and motion.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aarav Mehta — Full-Stack Engineer",
    description:
      "Crafting performant, design-led web products with Next.js, TypeScript, and motion.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} antialiased bg-background text-foreground grain`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
