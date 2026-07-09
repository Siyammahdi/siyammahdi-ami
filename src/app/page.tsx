"use client";

import { useEffect, useState } from "react";
import SmoothScroll from "@/components/portfolio/smooth-scroll";
import CustomCursor from "@/components/portfolio/custom-cursor";
import ScrollProgress from "@/components/portfolio/scroll-progress";
import Loader from "@/components/portfolio/loader";
import Navbar from "@/components/portfolio/navbar";
import Hero from "@/components/portfolio/hero";
import About from "@/components/portfolio/about";
import Projects from "@/components/portfolio/projects";
import Experience from "@/components/portfolio/experience";
import Contact from "@/components/portfolio/contact";
import Footer from "@/components/portfolio/footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Lock scroll while the loader is visible
  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [loading]);

  return (
    <SmoothScroll>
      <CustomCursor />
      <ScrollProgress />
      {loading && <Loader onDone={() => setLoading(false)} />}

      <div className="relative z-10">
        <Navbar />
        <main className="flex flex-col">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
