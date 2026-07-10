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
import ProjectLinks from "../project-links";
import SectionHeader from "../section-header";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FeaturedWork() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".featured-row", {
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

      // Animate the thumbnail clip reveals
      gsap.utils.toArray<HTMLElement>(".featured-row").forEach((row) => {
        const clip = row.querySelector(".thumb-clip");
        const img = row.querySelector(".thumb-img");
        if (!clip || !img) return;
        gsap.set(clip, { scaleX: 1, transformOrigin: "left" });
        gsap.set(img, { scale: 1.3 });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
            },
          })
          .to(clip, {
            scaleX: 0,
            transformOrigin: "right",
            duration: 1,
            ease: "power4.inOut",
          })
          .to(
            img,
            {
              scale: 1,
              duration: 1.4,
              ease: "power3.out",
            },
            0
          );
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
                <span className="word inline-block italic font-display font-normal text-emerald">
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
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/work/${p.slug}`}
              className="featured-row group block border-t border-border py-8 lg:py-10 hover:bg-card/30 transition-colors duration-500 -mx-6 lg:-mx-10 px-6 lg:px-10"
            >
              <div className="mx-auto max-w-[1600px] w-full grid grid-cols-12 gap-4 lg:gap-8 items-center">
                {/* Index */}
                <div className="col-span-2 lg:col-span-1 font-mono text-sm text-emerald">
                  {p.index}
                </div>

                {/* Thumbnail with clip reveal */}
                <div className="col-span-10 lg:col-span-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-border">
                    <div className="thumb-img absolute inset-0">
                      <img
                        src={p.thumbnail}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div
                      className="thumb-clip absolute inset-0 z-10"
                      style={{ background: "var(--emerald)" }}
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-ink">
                        <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform duration-500" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Name + summary */}
                <div className="col-span-12 lg:col-span-4">
                  <h3 className="font-sans-display text-2xl lg:text-3xl text-bone group-hover:text-emerald transition-colors duration-500 font-semibold tracking-[-0.03em]">
                    {p.name}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {p.category} · {p.year}
                  </p>
                  <p className="mt-3 text-muted-foreground leading-relaxed text-sm lg:text-base max-w-xl">
                    {p.summary}
                  </p>
                </div>

                {/* Metrics + links */}
                <div className="col-span-12 lg:col-span-3 flex flex-col lg:items-end gap-4">
                  <div className="flex gap-6">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.k} className="lg:text-right">
                        <div className="font-sans-display text-lg lg:text-xl text-emerald font-semibold tabular-nums">
                          {m.v}
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {m.k}
                        </div>
                      </div>
                    ))}
                  </div>
                  <ProjectLinks
                    githubUrl={p.githubUrl}
                    liveUrl={p.liveUrl}
                    variant="row"
                  />
                </div>
              </div>
            </Link>
          ))}
          <div className="border-t border-border" />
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
