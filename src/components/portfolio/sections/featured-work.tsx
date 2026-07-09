"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";
import SectionHeader from "../section-header";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FeaturedWork() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".featured-row", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-list",
          start: "top 80%",
        },
      });
    },
    { scope: rootRef }
  );

  const featured = PROJECTS.slice(0, 3);

  return (
    <section ref={rootRef} className="section-pad px-6 lg:px-10">
      <div className="mx-auto max-w-[1600px] w-full">
        <SectionHeader
          num="02"
          eyebrow="Selected Work"
          heading={
            <>
              <span className="block overflow-hidden">
                <span className="word inline-block">A small set of</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block italic text-lime">
                  shipped
                </span>{" "}
                <span className="word inline-block">products.</span>
              </span>
            </>
          }
          intro={
            <>
              Three recent projects — full case studies available on the work
              page, with metrics, process, and the parts I'm proudest of.
            </>
          }
        />

        <div className="featured-list">
          {featured.map((p, i) => (
            <Link
              key={p.id}
              href={`/work/${p.slug}`}
              className="featured-row group block border-t border-border py-8 lg:py-10 hover:bg-card/40 transition-colors -mx-6 lg:-mx-10 px-6 lg:px-10"
            >
              <div className="mx-auto max-w-[1600px] grid grid-cols-12 gap-4 lg:gap-8 items-baseline">
                {/* Index */}
                <div className="col-span-2 lg:col-span-1 font-mono text-sm text-lime">
                  {p.index}
                </div>
                {/* Name */}
                <div className="col-span-10 lg:col-span-5">
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-bone group-hover:text-lime transition-colors duration-500">
                    {p.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {p.category} · {p.year}
                  </p>
                </div>
                {/* Summary */}
                <div className="col-span-12 lg:col-span-4 lg:px-4">
                  <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                    {p.summary}
                  </p>
                </div>
                {/* Arrow */}
                <div className="col-span-12 lg:col-span-2 flex lg:justify-end">
                  <Magnetic strength={0.5}>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border text-bone group-hover:bg-lime group-hover:text-ink group-hover:border-lime transition-all duration-500">
                      <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform duration-500" />
                    </span>
                  </Magnetic>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Magnetic strength={0.3}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-bone hover:border-lime/60 hover:text-lime transition-colors"
            >
              View all {PROJECTS.length} projects
              <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform duration-500" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
