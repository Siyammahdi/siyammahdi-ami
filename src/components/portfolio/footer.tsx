"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = document.querySelector(".footer-progress-bar");
      if (!el) return;
      const scroll = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? (scroll / height) * 100 : 0;
      (el as HTMLElement).style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(".footer-big .word", {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.05,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".footer-big",
          start: "top 90%",
        },
      });
    },
    { scope: rootRef }
  );

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      ref={rootRef}
      className="relative border-t border-border pt-20 pb-10 px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-px bg-border">
          <div
            className="footer-progress-bar h-full bg-lime"
            style={{ width: "0%" }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
              [ End ]
            </span>
            <h3 className="footer-big mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-bone overflow-hidden">
              <span className="block overflow-hidden">
                <span className="word inline-block">Made with</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block italic text-lime">
                  intention
                </span>
                <span className="word inline-block"> — </span>
                <span className="word inline-block">2026.</span>
              </span>
            </h3>
          </div>

          <div className="lg:col-span-6 lg:pl-10 flex flex-col justify-end">
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              Built in Next.js 16 with TypeScript, Tailwind CSS, GSAP, and
              Lenis. Type set in Fraunces and Geist. No analytics, no
              trackers — just the page.
            </p>
            <Magnetic strength={0.3}>
              <button
                onClick={scrollTop}
                className="group inline-flex items-center gap-3 self-start rounded-full border border-border px-5 py-2.5 text-sm hover:border-lime/60 hover:text-lime transition-colors"
              >
                <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
                Back to top
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-line mb-6" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            © 2026 {PROFILE.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {PROFILE.social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-lime transition-colors hover-reveal"
              >
                {s.label}
              </a>
            ))}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            v2.6.0 — Edition Noir
          </div>
        </div>
      </div>
    </footer>
  );
}
