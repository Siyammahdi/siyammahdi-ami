"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";
import RevealImage from "../reveal-image";
import SectionHeader from "../section-header";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FeaturedWork() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".featured-card", {
        y: 60,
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
              <span className="split-line">
                <span className="word inline-block">A small set of</span>
              </span>
              <span className="split-line">
                <span className="word inline-block italic text-emerald">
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

        <div className="featured-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/work/${p.slug}`}
              className="featured-card group relative flex flex-col border border-border bg-card overflow-hidden hover:border-emerald/40 transition-colors duration-500"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/11] overflow-hidden">
                <RevealImage
                  src={p.thumbnail}
                  alt={p.name}
                  width={640}
                  height={440}
                  direction="up"
                  className="absolute inset-0"
                  imageClassName="group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Overlay info */}
                <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-bone bg-ink/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {p.index} / {p.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald text-ink">
                    <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform duration-500" />
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-display text-2xl text-bone group-hover:text-emerald transition-colors duration-500">
                    {p.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {p.year}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                  {p.summary}
                </p>
                {/* Mini metrics */}
                <div className="flex items-center gap-4 pt-4 border-t border-border">
                  {p.metrics.slice(0, 2).map((m) => (
                    <div key={m.k}>
                      <span className="font-display text-base text-emerald">
                        {m.v}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground ml-1.5">
                        {m.k}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <Magnetic strength={0.3}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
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
