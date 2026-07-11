import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SmoothScroll from "@/components/portfolio/smooth-scroll";
import CustomCursor from "@/components/portfolio/custom-cursor";
import ScrollProgress from "@/components/portfolio/scroll-progress";
import Navbar from "@/components/portfolio/navbar";
import Footer from "@/components/portfolio/footer";
import LoaderProvider from "@/components/portfolio/loader-provider";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  weight: "variable",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Siyam Mahdi — Crafting Modern Experiences",
    template: "%s · Siyam Mahdi",
  },
  description:
    "Portfolio of Siyam Mahdi — a full-stack developer crafting performant, design-led web products with Next.js, TypeScript, and a love for motion.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React Engineer",
    "Portfolio",
    "GSAP",
    "Interface Design",
    "Siyam Mahdi",
  ],
  authors: [{ name: "Siyam Mahdi" }],
  metadataBase: new URL("https://siyammahdi.vercel.app"),
  openGraph: {
    title: "Siyam Mahdi — Crafting Modern Experiences",
    description:
      "Crafting performant, design-led web products with Next.js, TypeScript, and motion.",
    type: "website",
    siteName: "Siyam Mahdi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siyam Mahdi — Crafting Modern Experiences",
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
        className={`${bricolage.variable} ${jetbrainsMono.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
      >
        <SmoothScroll>
          <CustomCursor />
          <ScrollProgress />
          <LoaderProvider />
          <div className="relative z-10 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </SmoothScroll>
      </body>
    </html>
  );
}
