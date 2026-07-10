"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Sparkles, Code2, Layers, Zap } from "lucide-react";
import { PROFILE, ABOUT } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICES = [
  {
    icon: Code2,
    label: "Product Engineering",
    desc: "End-to-end feature work — schema to scroll animation.",
  },
  {
    icon: Layers,
    label: "Design Systems",
    desc: "Token-driven systems that scale across teams.",
  },
  {
    icon: Zap,
    label: "Motion & Interaction",
    desc: "GSAP work that respects performance and story.",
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
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          0.6
        )
        .from(
          ".hero-cta",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.8
        )
        .from(
          ".hero-stat",
          {
            y: 24,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          },
          1
        )
        .from(
          ".hero-image-wrap",
          {
            scale: 0.95,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          0.3
        )
        .from(
          ".hero-service-card",
          {
            x: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          0.8
        )
        .from(
          ".hero-footer",
          {
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          1.3
        );

      // Parallax on scroll
      gsap.to(".hero-image-wrap", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-service-card", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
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
      <div className="pointer-events-none absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-emerald/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-[400px] w-[400px] rounded-full bg-amber/[0.04] blur-[120px]" />

      {/* Main 2-column grid */}
      <div className="relative mx-auto max-w-[1600px] w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* LEFT COLUMN: headline → subtitle → CTAs → stats */}
        <div className="flex flex-col justify-center order-2 lg:order-1">
          {/* Role label */}
          <div className="hero-role inline-flex items-center gap-2 mb-5">
            <Sparkles className="h-3.5 w-3.5 text-emerald" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
              {PROFILE.role} · {PROFILE.location}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-sans-display text-[14vw] sm:text-[11vw] lg:text-[6vw] leading-[0.92] tracking-[-0.045em] text-bone font-semibold">
            <span className="hero-line split-line">
              <span className="word inline-block mr-[0.12em]">{PROFILE.firstName}</span>
              <span className="word inline-block italic font-display font-normal text-emerald">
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
          <p className="hero-subtitle mt-6 max-w-lg text-base lg:text-lg text-muted-foreground leading-relaxed text-balance">
            {PROFILE.longTagline}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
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

          {/* Stats row at bottom of left column */}
          <div className="mt-10 lg:mt-14 grid grid-cols-2 gap-6 lg:gap-10 max-w-md">
            {PROFILE.stats.slice(0, 2).map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: image with floating service card */}
        <div className="relative order-1 lg:order-2 h-[420px] sm:h-[500px] lg:h-[600px]">
          {/* Image container */}
          <div className="hero-image-wrap absolute inset-0 rounded-2xl overflow-hidden border border-border">
            <Image
              src="/images/misc/workspace.jpg"
              alt="Aarav's workspace — where the engineering happens"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />

            {/* Top-left badge on image */}
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-ink/60 backdrop-blur-md border border-border px-3.5 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-bone">
                Currently building
              </span>
            </div>

            {/* Bottom-left name plate on image */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-bone/60 mb-1">
                  Based in
                </div>
                <div className="font-display text-xl text-bone">
                  {PROFILE.location}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10px] uppercase tracking-widest text-bone/60 mb-1">
                  Est.
                </div>
                <div className="font-display text-xl text-emerald">2018</div>
              </div>
            </div>
          </div>

          {/* Floating service card — sibling of image, positioned to overlap */}
          <div className="hero-service-card absolute bottom-4 -left-4 lg:-left-8 w-[240px] lg:w-[280px] rounded-2xl border border-border bg-card/95 backdrop-blur-xl overflow-hidden shadow-2xl shadow-emerald/[0.05] z-20">
            {/* Card header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-ink/40">
              <span className="font-mono text-[10px] uppercase tracking-widest text-bone">
                What I do
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald animate-pulse" />
            </div>
            {/* Card body — 3 services */}
            <div className="divide-y divide-border">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="flex items-start gap-2.5 px-4 py-2.5 hover:bg-ink/40 transition-colors"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald/10 border border-emerald/20 text-emerald flex-shrink-0 mt-0.5">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] uppercase tracking-widest text-emerald mb-0.5">
                        {s.label}
                      </div>
                      <div className="text-[10px] text-muted-foreground leading-snug line-clamp-1">
                        {s.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer row */}
      <div className="relative mx-auto max-w-[1600px] w-full mt-12 lg:mt-16">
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
