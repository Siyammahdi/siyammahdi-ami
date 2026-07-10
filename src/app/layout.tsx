import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import SmoothScroll from "@/components/portfolio/smooth-scroll";
import CustomCursor from "@/components/portfolio/custom-cursor";
import ScrollProgress from "@/components/portfolio/scroll-progress";
import Navbar from "@/components/portfolio/navbar";
import Footer from "@/components/portfolio/footer";
import LoaderProvider from "@/components/portfolio/loader-provider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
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
    default: "Aarav Mehta — Full-Stack Engineer & Interface Designer",
    template: "%s · Aarav Mehta",
  },
  description:
    "Portfolio of Aarav Mehta — a full-stack engineer crafting performant, design-led web products with Next.js, TypeScript, and a love for motion.",
  keywords: [
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React Engineer",
    "Portfolio",
    "GSAP",
    "Interface Design",
    "Aarav Mehta",
  ],
  authors: [{ name: "Aarav Mehta" }],
  metadataBase: new URL("https://aaravmehta.dev"),
  openGraph: {
    title: "Aarav Mehta — Full-Stack Engineer",
    description:
      "Crafting performant, design-led web products with Next.js, TypeScript, and motion.",
    type: "website",
    siteName: "Aarav Mehta",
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
        className={`${jakarta.variable} ${jetbrainsMono.variable} ${fraunces.variable} antialiased bg-background text-foreground`}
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
