"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import RevealImage from "../reveal-image";
import ProjectLinks from "../project-links";
import Magnetic from "../magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WorkList() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".work-row", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".work-list",
          start: "top 75%",
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="work-list">
      {PROJECTS.map((p) => (
        <Link
          key={p.id}
          href={`/work/${p.slug}`}
          className="work-row group block border-t border-border py-8 lg:py-10 hover:bg-card/40 transition-colors -mx-6 lg:-mx-10 px-6 lg:px-10"
        >
          <div className="mx-auto max-w-[1600px] w-full grid grid-cols-12 gap-4 lg:gap-8 items-start">
            {/* Index + year */}
            <div className="col-span-2 lg:col-span-1">
              <div className="font-mono text-sm text-emerald">{p.index}</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                {p.year}
              </div>
            </div>

            {/* Thumbnail */}
            <div className="col-span-10 lg:col-span-3">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-border">
                <RevealImage
                  src={p.thumbnail}
                  alt={p.name}
                  width={400}
                  height={250}
                  direction="up"
                  className="absolute inset-0"
                  imageClassName="group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 80vw, 25vw"
                />
              </div>
            </div>

            {/* Name + category */}
            <div className="col-span-12 lg:col-span-4">
              <h3 className="font-display text-2xl lg:text-3xl text-bone group-hover:text-emerald transition-colors duration-500">
                {p.name}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {p.category} · {p.role}
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed text-sm max-w-xl">
                {p.summary}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground group-hover:border-bone/30 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="col-span-12 lg:col-span-3 lg:px-4">
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:gap-2">
                {p.metrics.map((m) => (
                  <div key={m.k}>
                    <div className="font-display text-lg lg:text-xl text-emerald tabular-nums">
                      {m.v}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5 leading-tight">
                      {m.k}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow + Links */}
            <div className="col-span-12 lg:col-span-1 flex flex-col lg:items-end gap-3">
              <ProjectLinks
                githubUrl={p.githubUrl}
                liveUrl={p.liveUrl}
                variant="row"
              />
              <Magnetic strength={0.5}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-bone group-hover:bg-emerald group-hover:text-ink group-hover:border-emerald transition-all duration-500">
                  <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform duration-500" />
                </span>
              </Magnetic>
            </div>
          </div>
        </Link>
      ))}
      <div className="border-t border-border" />
    </div>
  );
}
