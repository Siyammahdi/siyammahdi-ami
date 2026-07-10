"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ABOUT, PROFILE } from "@/lib/data/portfolio";
import AnimatedHeading from "../animated-heading";
import Magnetic from "../magnetic";
import TechIcon from "../tech-icon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutTeaser() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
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

      gsap.from(".about-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-philosophy",
          start: "top 80%",
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section ref={rootRef} className="section-pad px-6 lg:px-10 border-t border-border">
      <div className="mx-auto max-w-[1600px] w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
              [ 01 ] About
            </span>
            <AnimatedHeading
              as="h2"
              className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold"
            >
              <span className="split-line">
                <span className="word inline-block">An engineer</span>
              </span>
              <span className="split-line">
                <span className="word inline-block">who treats the</span>
              </span>
              <span className="split-line">
                <span className="word inline-block italic font-display font-normal text-emerald">
                  interface
                </span>{" "}
                <span className="word inline-block">as a craft.</span>
              </span>
            </AnimatedHeading>
          </div>

          <div className="lg:col-span-5 lg:pt-3">
            <div className="about-body space-y-5 max-w-md">
              <p className="about-para text-bone text-lg leading-relaxed">
                {ABOUT.intro}
              </p>
              <p className="about-para text-muted-foreground leading-relaxed">
                {ABOUT.paragraphs[0]}
              </p>
              <div className="about-para pt-4">
                <Magnetic strength={0.3}>
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
                  >
                    Full story
                    <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform duration-500" />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophy cards */}
        <div className="about-philosophy grid grid-cols-1 md:grid-cols-3 gap-px bg-border mb-16">
          {ABOUT.philosophy.map((p) => (
            <div
              key={p.num}
              className="about-card group bg-ink p-8 hover:bg-card transition-colors duration-500"
            >
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
                {p.num}
              </span>
              <h3 className="mt-4 font-display text-2xl text-bone mb-3 group-hover:text-emerald transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Stack */}
        <div className="about-stack">
          <div className="flex items-baseline justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Working stack
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {ABOUT.stack.length} tools · {PROFILE.stats[0].value}
              {PROFILE.stats[0].suffix} years
            </span>
          </div>
          <div className="section-line mb-8" />
          <div className="flex flex-wrap gap-2">
            {ABOUT.stack.map((s) => (
              <span
                key={s}
                className="about-pill inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
              >
                <TechIcon name={s} className="h-4 w-4" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
