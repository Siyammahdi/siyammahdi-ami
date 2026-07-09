"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ExperienceTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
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
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="exp-list relative">
      {/* Vertical line */}
      <div className="hidden lg:block absolute lg:left-[calc(33.333%-0.5px)] top-2 bottom-2 w-px bg-border">
        <div className="exp-line-fill absolute inset-0 bg-gradient-to-b from-emerald via-amber to-transparent" />
      </div>

      {EXPERIENCE.map((exp, i) => (
        <div
          key={exp.company + exp.period}
          className="exp-item grid grid-cols-1 lg:grid-cols-12 gap-x-10 py-10 border-b border-border last:border-0"
        >
          {/* Period + dot */}
          <div className="lg:col-span-4 relative">
            <div className="hidden lg:block absolute right-[-21px] top-2">
              <span className="block h-3 w-3 rounded-full bg-emerald ring-4 ring-ink" />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
              0{i + 1}
            </span>
            <p className="mt-3 font-mono text-sm text-muted-foreground">
              {exp.period}
            </p>
            <p className="mt-1 font-display text-xl text-bone">
              {exp.company}
            </p>
          </div>

          {/* Body */}
          <div className="lg:col-span-8 lg:pl-10">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
              <h3 className="font-display text-3xl lg:text-4xl text-bone">
                {exp.role}
              </h3>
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
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-emerald" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
