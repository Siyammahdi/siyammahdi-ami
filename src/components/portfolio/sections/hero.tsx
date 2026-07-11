"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  Zap,
  Activity,
  Gauge,
  Layers,
  Star,
  GitFork,
} from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Ghost cards — bigger, more creative with richer content
const GHOST_CARDS = [
  {
    icon: TrendingUp,
    label: "Halcyon Analytics",
    meta: "Events processed daily",
    value: "2.4B",
    accent: "#d4ff3f",
  },
  {
    icon: Zap,
    label: "Dashboard p95",
    meta: "Edge-rendered response",
    value: "94ms",
    accent: "#d4ff3f",
  },
  {
    icon: Activity,
    label: "Atlas Commerce",
    meta: "Time on site increase",
    value: "+41%",
    accent: "#e8945a",
  },
  {
    icon: Gauge,
    label: "Loom OS",
    meta: "Deploy time reduction",
    value: "-82%",
    accent: "#e8945a",
  },
  {
    icon: Star,
    label: "Open Source",
    meta: "GitHub stars total",
    value: "4.8k",
    accent: "#d4ff3f",
  },
  {
    icon: GitFork,
    label: "Verse Studio",
    meta: "Active studios building",
    value: "1.2k",
    accent: "#d4ff3f",
  },
  {
    icon: Layers,
    label: "Design System",
    meta: "Teams adopted",
    value: "6",
    accent: "#e8945a",
  },
  {
    icon: Gauge,
    label: "Lighthouse",
    meta: "Average performance score",
    value: "98",
    accent: "#d4ff3f",
  },
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.6 });

      tl.from(".hero-role", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        .from(
          ".hero-line .word",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.1
        )
        .from(
          ".hero-subtitle",
          { y: 20, opacity: 0, duration: 0.7, ease: "power3.out" },
          0.6
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
          0.8
        )
        .from(
          ".hero-stat",
          { y: 24, opacity: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" },
          1
        )
        .from(
          ".hero-headshot",
          { y: 60, opacity: 0, duration: 1.2, ease: "power3.out" },
          0.3
        )
        .from(
          ".hero-marquee-col",
          { x: 40, opacity: 0, duration: 0.8, ease: "power3.out" },
          0.8
        )
        .from(
          ".hero-footer",
          { opacity: 0, duration: 0.5, ease: "power2.out" },
          1.3
        );

      // Vertical marquee — scrolls infinitely
      gsap.to(".hero-vmarquee-track", {
        yPercent: -50,
        duration: 24,
        repeat: -1,
        ease: "none",
      });

     // Parallax
gsap.to(".hero-headshot", {
  yPercent: -6,
  ease: "none",
  scrollTrigger: {
    trigger: rootRef.current,
    start: "top top",
    end: "bottom top",
    scrub: 1,
  },
});

// Scale up while scrolling
gsap.fromTo(
  ".hero-headshot",
  { scale: 1 },
  {
    scale: 3, // adjust to taste
    ease: "none",
    scrollTrigger: {
      trigger: rootRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  }
);
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col pt-28 lg:pt-32 pb-8 px-6 lg:px-10 overflow-hidden"
    >
      {/* Background dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[500px] w-[500px] rounded-full bg-emerald/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -right-20 h-[400px] w-[400px] rounded-full bg-amber/[0.04] blur-[120px]" />

      {/* Main 3-column grid: equal width (4/4/4) — left | center (headshot) | right (marquee) */}
      <div className="relative mx-auto max-w-[1600px] w-full flex-1  grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4 items-stretch">
        {/* LEFT COLUMN (1/3): headline → subtitle → CTAs → stats */}
        <div className="flex flex-col justify-center">
          {/* Role label */}
          <div className="hero-role inline-flex items-center gap-2 mb-5">
            <Sparkles className="h-3.5 w-3.5 text-emerald" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
              {PROFILE.role} · {PROFILE.location}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-sans-display text-[13vw] sm:text-[10vw] lg:text-[4.5vw] leading-[0.92] tracking-[-0.045em] text-bone font-semibold">
            <span className="hero-line split-line">
              <span className="word inline-block mr-[0.12em]">{PROFILE.firstName}</span>
              <span className="word inline-block  text-emerald">
                {PROFILE.lastName}
              </span>
            </span>
            <span className="hero-line split-line">
              <span className="word inline-block">is</span>{" "}
              <span className="word inline-block italic font-display font-normal text-amber">
                right here.
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle mt-5 max-w-md text-base lg:text-lg text-muted-foreground leading-relaxed text-balance">
            {PROFILE.longTagline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="hero-cta">
              <Magnetic strength={0.4}>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
                >
                  See selected work
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Magnetic>
            </div>
            <div className="hero-cta">
              <Magnetic strength={0.3}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/40 backdrop-blur-sm px-5 py-3 text-sm text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
                >
                  Start a project
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 lg:mt-10 grid grid-cols-2 gap-6 max-w-md">
            {PROFILE.stats.slice(0, 2).map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* CENTER COLUMN (1/3): headshot image — centered horizontally, anchored to bottom */}
        <div className="relative flex justify-center min-h-[400px] lg:min-h-[600px] items-end">
          {/* Glow behind headshot */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[300px] rounded-full bg-emerald/[0.1] blur-[100px]" />

          {/* Headshot — anchored to bottom, mask blends edges into background */}
          <div className="hero-headshot relative w-full scale-120 max-w-[340px] lg:max-w-[380px] h-[400px] lg:h-[560px]">
            <Image
              src="/images/misc/siyam.png"
              alt={`${PROFILE.name} — ${PROFILE.role}`}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 33vw"
              className="object-cover object-top"
              style={{
                maskImage:
                  "radial-gradient(ellipse 75% 85% at 50% 35%, black 45%, transparent 80%), linear-gradient(to bottom, black 0%, black 85%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 75% 85% at 50% 35%, black 45%, transparent 80%), linear-gradient(to bottom, black 0%, black 85%, transparent 100%)",
                maskComposite: "intersect",
                WebkitMaskComposite: "source-in",
              }}
            />
          </div>

          {/* Currently building card — positioned at bottom center over the headshot */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[200px] rounded-xl bg-card/90 backdrop-blur-md border border-border px-4 py-2.5 shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse flex-shrink-0" />
              <div className="min-w-0">
                <div className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground leading-none mb-1">
                  Currently
                </div>
                <div className="text-xs text-emerald font-medium leading-none truncate">
                  Building @ Techwitpro
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (1/3): vertical marquee with CSS mask (no overlay) */}
        <div className="hero-marquee-col relative h-[520px] lg:h-[640px] overflow-hidden w-2/3 ml-auto">
          {/* CSS mask — fades top and bottom without solid color overlay */}
          <div
            className="absolute inset-0"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
            }}
          >
            {/* Marquee label */}
            <div className="absolute top-2 left-0 right-0 z-20 text-center">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                Live activity
              </span>
            </div>

            {/* Vertical marquee track — bigger, more creative cards */}
            <div className="hero-vmarquee-track flex flex-col gap-12 px-1 pt-8">
              {[...GHOST_CARDS, ...GHOST_CARDS].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div
                    key={i}
                    className="ghost-card group relative rounded-2xl bg-card/30 backdrop-blur-md p-4 hover:border-emerald/40 hover:bg-card/80 transition-all duration-300 overflow-hidden"
                  >
                    {/* Accent line at top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-px opacity-40"
                      style={{ background: card.accent }}
                    />

                    {/* Icon + value row */}
                    <div className="flex items-start justify-between mb-3">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: `${card.accent}15`,
                          borderColor: `${card.accent}40`,
                          color: card.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="font-sans-display text-2xl font-semibold tabular-nums tracking-[-0.02em]" style={{ color: card.accent }}>
                        {card.value}
                      </div>
                    </div>

                    {/* Label + meta */}
                    <div>
                      <div className="text-sm text-bone font-medium leading-tight">
                        {card.label}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                        {card.meta}
                      </div>
                    </div>

                    {/* Hover arrow */}
                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer row */}
      <div className="relative mx-auto max-w-[1600px] w-full mt-8 lg:mt-12">
        <div className="section-line mb-5" />
        <div className="hero-footer flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <ArrowDown className="h-3 w-3 animate-bounce" />
            Scroll to explore
          </span>
          <div className="hidden md:flex items-center gap-6">
            {PROFILE.stats.slice(2).map((s) => (
              <div key={s.label} className="text-right">
                <span className="font-sans-display text-lg text-bone font-semibold tabular-nums">
                  {s.value.toLocaleString()}{s.suffix}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground ml-2">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            00 / Index
          </span>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counter = { v: 0 };
      gsap.to(counter, {
        v: value,
        duration: 2,
        ease: "power2.out",
        delay: 1.4,
        onUpdate: () => {
          const el = ref.current?.querySelector(".stat-num");
          if (el) {
            el.textContent = Math.floor(counter.v).toLocaleString() + suffix;
          }
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="hero-stat">
      <div className="font-sans-display text-4xl lg:text-5xl text-emerald tabular-nums font-semibold tracking-[-0.02em]">
        <span className="stat-num">0{suffix}</span>
      </div>
      <div className="mt-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
