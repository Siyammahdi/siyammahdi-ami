"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";
import AnimatedHeading from "./animated-heading";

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
      gsap.from(".footer-cta .word", {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.05,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".footer-cta",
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
      className="relative border-t border-border pt-20 pb-10 px-6 lg:px-10 mt-auto"
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-px bg-border">
        <div
          className="footer-progress-bar h-full bg-lime"
          style={{ width: "0%" }}
        />
      </div>

      <div className="mx-auto max-w-[1600px] w-full">
        {/* CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-20">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
              [ End ]
            </span>
            <AnimatedHeading
              as="h2"
              className="footer-cta mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-bone"
            >
              <span className="block overflow-hidden">
                <span className="word inline-block">Let's build</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block italic text-lime">
                  something
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block">worth shipping.</span>
              </span>
            </AnimatedHeading>
          </div>

          <div className="lg:col-span-4 lg:pl-10 flex flex-col justify-end gap-6">
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Currently considering senior full-stack roles, founding-engineer
              positions, and a small number of contract engagements for Q3 2026.
            </p>
            <div className="flex flex-wrap gap-3">
              <Magnetic strength={0.3}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-lime text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
                >
                  Start a project
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUp className="h-4 w-4 rotate-45" />
                  </span>
                </Link>
              </Magnetic>
              <Magnetic strength={0.3}>
                <button
                  onClick={scrollTop}
                  className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:border-lime/60 hover:text-lime transition-colors"
                >
                  <ArrowUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
                  Top
                </button>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-line mb-6" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-lime text-lime text-[10px] font-bold">
              {PROFILE.initials}
            </span>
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
            v3.0 — Edition Noir
          </div>
        </div>
      </div>
    </footer>
  );
}
