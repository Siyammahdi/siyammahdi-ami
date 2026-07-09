"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Experience() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".exp-headline .word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".exp-headline",
          start: "top 85%",
        },
      });

      // Vertical progress line draws as you scroll
      gsap.from(".exp-line-fill", {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: ".exp-list",
          start: "top 70%",
          end: "bottom 80%",
          scrub: 0.6,
        },
      });

      // Each item
      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item) => {
        gsap.from(item, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });

      // Period badge counter pulse
      gsap.utils.toArray<HTMLElement>(".exp-dot").forEach((dot) => {
        gsap.to(dot, {
          scale: 1.4,
          duration: 1.4,
          ease: "power1.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="experience"
      className="relative py-28 lg:py-40 px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
          [ 03 ] Experience
        </span>
        <h2 className="exp-headline mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-bone mb-16 lg:mb-24">
          <span className="block overflow-hidden">
            <span className="word inline-block">Seven years,</span>
          </span>
          <span className="block overflow-hidden">
            <span className="word inline-block italic text-lime">
              four teams,
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="word inline-block">one obsession.</span>
          </span>
        </h2>

        {/* Timeline */}
        <div className="exp-list relative grid grid-cols-1 lg:grid-cols-12 gap-x-10">
          {/* Vertical line */}
          <div className="hidden lg:block absolute lg:left-[calc(33.333%-0.5px)] top-2 bottom-2 w-px bg-border">
            <div className="exp-line-fill absolute inset-0 bg-gradient-to-b from-lime via-amber to-transparent" />
          </div>

          {EXPERIENCE.map((exp, i) => (
            <div
              key={exp.company + exp.period}
              className="exp-item lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 py-10 border-b border-border last:border-0"
            >
              {/* Period + dot */}
              <div className="lg:col-span-4 relative">
                <div className="hidden lg:block absolute right-[-21px] top-2">
                  <span className="exp-dot block h-3 w-3 rounded-full bg-lime ring-4 ring-ink" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                  0{i + 1}
                </span>
                <p className="mt-3 font-mono text-sm text-muted-foreground">
                  {exp.period}
                </p>
              </div>

              {/* Body */}
              <div className="lg:col-span-8 lg:pl-10">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                  <h3 className="font-display text-3xl lg:text-4xl text-bone">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-sm text-amber">
                    @ {exp.company}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">
                  {exp.summary}
                </p>
                <ul className="space-y-2 max-w-2xl">
                  {exp.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-sm text-bone/85 leading-relaxed"
                    >
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-lime" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
