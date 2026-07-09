"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Header reveal
      gsap.from(".work-headline .word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".work-headline",
          start: "top 85%",
        },
      });

      // Card reveal — works for both vertical (mobile) and horizontal (desktop)
      gsap.from(".project-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".work-track",
          start: "top 80%",
        },
      });

      // Horizontal scroll on desktop only
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        const totalWidth = track.scrollWidth;
        const distance = Math.max(0, totalWidth - window.innerWidth);

        const hScroll = gsap.to(track, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            id: "hScroll",
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${distance + 200}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const el = document.querySelector(".work-progress");
              if (el) {
                el.textContent = String(
                  Math.floor(self.progress * 100)
                ).padStart(2, "0");
              }
            },
          },
        });

        return () => {
          hScroll.kill();
        };
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="work"
      className="relative lg:h-screen lg:overflow-hidden px-6 lg:px-10 py-24 lg:py-0 flex flex-col justify-center"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
              [ 02 ] Selected Work
            </span>
            <h2 className="work-headline mt-4 font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-bone">
              <span className="block overflow-hidden">
                <span className="word inline-block">A small set of</span>
              </span>
              <span className="block overflow-hidden">
                <span className="word inline-block italic text-lime">
                  shipped
                </span>{" "}
                <span className="word inline-block">products.</span>
              </span>
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Drag / scroll →
            </span>
            <span className="font-mono text-2xl text-lime tabular-nums">
              <span className="work-progress">00</span>
              <span className="text-muted-foreground text-base">/100</span>
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal track (desktop) / vertical stack (mobile) */}
      <div className="lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]">
        <div
          ref={trackRef}
          className="work-track flex flex-col lg:flex-row gap-6 lg:gap-8 lg:w-max"
        >
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
          <EndCard />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  return (
    <article
      className="project-card group relative flex-shrink-0 w-full lg:w-[640px] border border-border bg-card overflow-hidden"
      data-cursor="hover"
    >
      {/* Visual top */}
      <div className="relative project-img-wrap aspect-[16/10] overflow-hidden bg-ink">
        <ProjectVisual project={project} />
        <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-bone/80 backdrop-blur-sm bg-ink/40 px-3 py-1.5 rounded-full">
            {project.category}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-bone/80 backdrop-blur-sm bg-ink/40 px-3 py-1.5 rounded-full">
            {project.year}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
          <span className="font-display text-[8rem] leading-none text-bone/10 group-hover:text-lime/30 transition-colors duration-700">
            {project.index}
          </span>
          <Magnetic
            strength={0.5}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Magnetic>
        </div>
      </div>

      {/* Body */}
      <div className="p-8 lg:p-10">
        <div className="flex items-baseline justify-between mb-3">
          <h3 className="font-display text-3xl lg:text-4xl text-bone group-hover:text-lime transition-colors duration-500">
            {project.name}
          </h3>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {project.role}
          </span>
        </div>
        <p className="text-muted-foreground leading-relaxed mb-6 max-w-xl">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-6 border-y border-border py-5">
          {project.metrics.map((m) => (
            <div key={m.k}>
              <div className="font-display text-2xl text-bone tabular-nums">
                {m.v}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                {m.k}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground group-hover:border-bone/30 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectVisual({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  // Pure CSS / SVG art — no external images, keeps the aesthetic consistent
  const accent = project.accent;
  return (
    <div className="project-img absolute inset-0 flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accent}33, transparent 60%)`,
        }}
      />
      <svg
        viewBox="0 0 400 250"
        className="relative w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`g-${project.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.5" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <pattern
            id={`p-${project.id}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 10 L 20 10 M 10 0 L 10 20"
              stroke={accent}
              strokeOpacity="0.15"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#p-${project.id})`} />
        {/* Abstract composition */}
        <circle
          cx="120"
          cy="120"
          r="80"
          fill={`url(#g-${project.id})`}
        />
        <circle
          cx="280"
          cy="140"
          r="40"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle
          cx="320"
          cy="80"
          r="6"
          fill={accent}
        />
        <path
          d="M 40 200 Q 150 120 360 180"
          stroke={accent}
          strokeWidth="1.5"
          fill="none"
          strokeOpacity="0.7"
        />
        <text
          x="20"
          y="235"
          fill="var(--muted-foreground)"
          fontSize="9"
          fontFamily="var(--font-geist-mono)"
          letterSpacing="2"
          className="uppercase"
        >
          {project.name} / case
        </text>
      </svg>
    </div>
  );
}

function EndCard() {
  return (
    <article className="project-card group relative flex-shrink-0 w-full lg:w-[420px] border border-dashed border-border bg-ink/40 flex flex-col items-center justify-center p-10 text-center">
      <span className="font-display text-7xl text-lime italic mb-4">→</span>
      <h3 className="font-display text-3xl text-bone mb-3">
        More on the way
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
        Two more case studies are being written. If you'd like the long-form
        deck in the meantime, just ask.
      </p>
      <Magnetic strength={0.4}>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document
              .querySelector("#contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:border-lime/60 hover:text-lime transition-colors"
        >
          Request full deck
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </Magnetic>
    </article>
  );
}
