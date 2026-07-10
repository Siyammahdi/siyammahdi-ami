"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TESTIMONIALS } from "@/lib/data/portfolio";
import SectionHeader from "../section-header";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Testimonials() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonial-grid",
          start: "top 80%",
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="section-pad px-6 lg:px-10 border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        <SectionHeader
          num="03"
          eyebrow="What people say"
          heading={
            <>
              <span className="split-line">
                <span className="word inline-block">Trusted by</span>
              </span>
              <span className="split-line">
                <span className="word inline-block italic font-display font-normal text-emerald">
                  thoughtful
                </span>{" "}
                <span className="word inline-block">teams.</span>
              </span>
            </>
          }
          intro={
            <>
              A few words from the people I've shipped alongside — founders,
              product leaders, and the engineers who inherited my code.
            </>
          }
        />

        <div className="testimonial-grid grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="testimonial-card bg-ink p-8 lg:p-10 flex flex-col"
            >
              <span className="font-display text-6xl text-emerald/40 leading-none mb-6">
                &ldquo;
              </span>
              <blockquote className="flex-1 text-bone leading-relaxed mb-8">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-6 border-t border-border">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-card border border-border font-mono text-xs text-emerald">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <div className="font-display text-base text-bone">
                    {t.name}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {t.title}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
