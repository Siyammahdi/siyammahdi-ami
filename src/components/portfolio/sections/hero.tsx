"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Sparkles, Zap, Code2, Layers } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";
import TechIcon from "../tech-icon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MARQUEE_ITEMS = [
  "Full-Stack Engineering",
  "Interface Design",
  "Motion Systems",
  "Performance Audits",
  "Design Systems",
  "Real-time Apps",
];

const LIVE_STATUS = [
  { label: "Now", value: "Building Verse Studio", icon: Code2 },
  { label: "Stack", value: "Next.js · GSAP · tRPC", icon: Layers },
  { label: "Status", value: "Open to work Q3 2026", icon: Zap },
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.6 });

      // Badge slides in
      tl.from(".hero-badge", {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      })
        // Headline words rise up
        .from(
          ".hero-line .word",
          {
            yPercent: 110,
            duration: 1,
            stagger: 0.07,
            ease: "power4.out",
          },
          0.1
        )
        // Subtitle fades in
        .from(
          ".hero-subtitle",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          0.7
        )
        // CTAs slide up
        .from(
          ".hero-cta",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.85
        )
        // Status panel slides in from right
        .from(
          ".hero-panel",
          {
            x: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          0.5
        )
        // Marquee fades in
        .from(
          ".hero-marquee",
          {
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          1
        )
        // Stats counter
        .from(
          ".hero-stat",
          {
            y: 24,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power3.out",
          },
          1.1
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

      // Marquee infinite scroll
      gsap.to(".hero-marquee-track", {
        xPercent: -50,
        duration: 25,
        repeat: -1,
        ease: "none",
      });

      // Floating orbit badges
      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 40,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Pulse on the live dot
      gsap.to(".hero-live-dot", {
        scale: 1.4,
        opacity: 0.4,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });

      // Parallax on scroll
      gsap.to(".hero-content", {
        yPercent: -15,
        opacity: 0.4,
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
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 lg:pt-32 pb-8 px-6 lg:px-10 overflow-hidden"
    >
      {/* Background dot grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Glow orbs */}
      <div className="pointer-events-none absolute -top-40 -right-20 h-[500px] w-[500px] rounded-full bg-emerald/[0.07] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-1/3 -left-20 h-[400px] w-[400px] rounded-full bg-amber/[0.05] blur-[120px]" />

      {/* Floating tech orbit badges (decorative) — more visible */}
      <div className="hero-orbit pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden xl:block">
        <div className="relative h-[700px] w-[700px]">
          <FloatingTech icon="Next.js" angle={15} radius={320} />
          <FloatingTech icon="TypeScript" angle={75} radius={320} />
          <FloatingTech icon="GSAP" angle={135} radius={320} />
          <FloatingTech icon="React" angle={195} radius={320} />
          <FloatingTech icon="PostgreSQL" angle={255} radius={320} />
          <FloatingTech icon="Tailwind CSS" angle={315} radius={320} />
        </div>
      </div>

      <div className="hero-content relative mx-auto max-w-[1600px] w-full flex-1 flex flex-col justify-center">
        {/* Top row: badge + meta */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-10">
          <div className="hero-badge inline-flex items-center gap-2.5 rounded-full border border-border bg-card/40 backdrop-blur-sm px-4 py-2">
            <span className="hero-live-dot inline-block h-2 w-2 rounded-full bg-emerald" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-bone">
              {PROFILE.availability}
            </span>
          </div>
          <div className="hidden md:flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>{PROFILE.location}</span>
            <span className="h-px w-8 bg-border" />
            <span>Est. 2018</span>
          </div>
        </div>

        {/* Main grid: headline + status panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Headline column */}
          <div className="lg:col-span-8">
            {/* Role label */}
            <div className="hero-badge mb-5 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-emerald" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald">
                {PROFILE.role}
              </span>
            </div>

            {/* Big headline */}
            <h1 className="font-sans-display text-[12vw] sm:text-[10vw] lg:text-[7vw] leading-[0.9] tracking-[-0.045em] text-bone font-semibold">
              <span className="hero-line split-line">
                <span className="word inline-block mr-[0.12em]">{PROFILE.firstName}</span>
                <span className="word inline-block italic font-display font-normal text-emerald">
                  {PROFILE.lastName}
                </span>
              </span>
              <span className="hero-line split-line">
                <span className="word inline-block">builds</span>{" "}
                <span className="word inline-block">fast,</span>
              </span>
              <span className="hero-line split-line">
                <span className="word inline-block">considered</span>{" "}
                <span className="word inline-block italic font-display font-normal text-amber">
                  software.
                </span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle mt-6 max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed text-balance">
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
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
                  >
                    More about me
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Status panel column */}
          <div className="hero-panel lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card/70 backdrop-blur-xl overflow-hidden shadow-2xl shadow-emerald/[0.03]">
              {/* Panel header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-ink/40">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald animate-pulse" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-bone">
                    Live Status
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  v3.0
                </span>
              </div>

              {/* Panel body */}
              <div className="divide-y divide-border">
                {LIVE_STATUS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 px-5 py-4 hover:bg-card transition-colors"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 border border-emerald/20 text-emerald flex-shrink-0">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                          {item.label}
                        </div>
                        <div className="text-sm text-bone truncate">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Panel footer with socials */}
              <div className="px-5 py-4 border-t border-border bg-ink/40">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2.5">
                  Connect
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground hover:border-emerald/60 hover:text-emerald transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee ticker */}
      <div className="hero-marquee relative border-y border-border py-3 mb-6 overflow-hidden">
        <div className="hero-marquee-track inline-flex whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center font-display text-xl lg:text-2xl text-bone/70 italic px-6"
            >
              {item}
              <span className="text-emerald not-italic font-mono text-xs mx-5">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats + footer */}
      <div className="relative mx-auto max-w-[1600px] w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 mb-6">
          {PROFILE.stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <div className="hero-footer flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <ArrowDown className="h-3 w-3 animate-bounce" />
            Scroll to explore
          </span>
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            00 / Index
          </span>
        </div>
      </div>
    </section>
  );
}

function FloatingTech({
  icon,
  angle,
  radius,
}: {
  icon: string;
  angle: number;
  radius: number;
}) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.cos(rad) * radius;
  const y = Math.sin(rad) * radius;

  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{ transform: `translate(${x}px, ${y}px)` }}
    >
      <div
        className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-card/90 backdrop-blur-md px-3.5 py-2 shadow-lg shadow-emerald/[0.05]"
        style={{ transform: `translate(-50%, -50%) rotate(${-angle}deg)` }}
      >
        <TechIcon name={icon} className="h-4 w-4" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-bone whitespace-nowrap">
          {icon}
        </span>
      </div>
    </div>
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
        delay: 1.6,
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
      <div className="font-sans-display text-4xl lg:text-5xl text-bone tabular-nums font-semibold tracking-[-0.02em]">
        <span className="stat-num">0{suffix}</span>
      </div>
      <div className="mt-1.5 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
