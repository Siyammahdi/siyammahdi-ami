"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ServicesGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".service-card", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".service-grid",
          start: "top 80%",
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="service-grid grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
      {ABOUT.services.map((s, i) => (
        <div
          key={s.title}
          className="service-card group relative bg-ink p-8 lg:p-10 hover:bg-card transition-colors duration-500"
        >
          <div className="flex items-start justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
              0{i + 1}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Service
            </span>
          </div>
          <h3 className="font-display text-3xl lg:text-4xl text-bone mb-4 group-hover:text-emerald transition-colors">
            {s.title}
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6 max-w-md">
            {s.desc}
          </p>
          <ul className="space-y-2">
            {s.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-center gap-3 text-sm text-bone/85"
              >
                <span className="h-1 w-1 rounded-full bg-emerald" />
                {d}
              </li>
            ))}
          </ul>
          <div className="mt-8 h-px w-full bg-border group-hover:bg-emerald/40 transition-colors duration-500" />
        </div>
      ))}
    </div>
  );
}
