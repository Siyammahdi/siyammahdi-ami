"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Section header reveal
      gsap.from(".about-headline .word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-headline",
          start: "top 85%",
        },
      });

      // Paragraph lines fade in
      gsap.from(".about-para", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-body",
          start: "top 80%",
        },
      });

      // Stack pills
      gsap.from(".about-pill", {
        y: 18,
        opacity: 0,
        duration: 0.5,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-stack",
          start: "top 85%",
        },
      });

      // Service cards reveal
      gsap.from(".about-service", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-services",
          start: "top 80%",
        },
      });

      // Vertical label parallax
      gsap.to(".about-vertical", {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Index number marquee slow drift
      gsap.to(".about-marquee-track", {
        xPercent: -50,
        ease: "none",
        repeat: -1,
        duration: 28,
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="about"
      className="relative py-28 lg:py-40 px-6 lg:px-10"
    >
      {/* Side vertical text */}
      <div className="pointer-events-none absolute left-2 top-0 h-full hidden lg:flex items-center">
        <span className="about-vertical vertical-text font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
          01 — About the engineer
        </span>
      </div>

      <div className="mx-auto max-w-[1600px] w-full">
        {/* Marquee */}
        <div className="about-marquee relative overflow-hidden border-y border-border py-4 mb-20 lg:mb-28">
          <div className="about-marquee-track">
            {Array.from({ length: 2 }).map((_, dup) => (
              <span
                key={dup}
                className="font-display text-3xl lg:text-5xl text-bone/80 italic pr-8"
              >
                <span className="text-lime not-italic font-mono text-base mx-6">
                  ✦
                </span>
                Engineer / Designer / Motion-tinkerer / Mentor / Writer
                <span className="text-amber not-italic font-mono text-base mx-6">
                  ✦
                </span>
                Available Q3 2026
              </span>
            ))}
          </div>
        </div>

        {/* Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
              [ 01 ] About
            </span>
            <h2 className="about-headline mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-bone">
              <span className="block overflow-hidden">
                <span className="word inline-block">An engineer</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block">who treats the</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block italic text-lime">
                  interface
                </span>{" "}
                <span className="word inline-block">as a craft.</span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pt-3">
            <div className="about-body space-y-6 max-w-md">
              {ABOUT.paragraphs.map((p, i) => (
                <p key={i} className="about-para text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Stack */}
        <div className="about-stack mt-20 lg:mt-28">
          <div className="flex items-baseline justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Working stack
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {ABOUT.stack.length} tools
            </span>
          </div>
          <div className="section-line mb-8" />
          <div className="flex flex-wrap gap-2">
            {ABOUT.stack.map((s) => (
              <span
                key={s}
                className="about-pill rounded-full border border-border px-4 py-2 text-sm text-bone hover:border-lime/60 hover:text-lime transition-colors"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="about-services mt-20 lg:mt-28">
          <div className="flex items-baseline justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              How I help
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {ABOUT.services.length} services
            </span>
          </div>
          <div className="section-line mb-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {ABOUT.services.map((s, i) => (
              <div
                key={s.title}
                className="about-service group relative bg-ink p-8 lg:p-10 hover:bg-card transition-colors duration-500"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                    0{i + 1}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    Service
                  </span>
                </div>
                <h3 className="font-display text-3xl lg:text-4xl text-bone mb-4 group-hover:text-lime transition-colors">
                  {s.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">
                  {s.desc}
                </p>
                <div className="mt-8 h-px w-full bg-border group-hover:bg-lime/40 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
