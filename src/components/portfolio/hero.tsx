"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Animate lines in after loader finishes
      const tl = gsap.timeline({ delay: 0.1 });

      tl.from(".hero-eyebrow", {
        y: 20,
        opacity: 0,
        duration: 0.7,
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
          ".hero-tag",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.6
        )
        .from(
          ".hero-cta",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
          },
          0.8
        )
        .from(
          ".hero-stat",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.9
        )
        .from(
          ".hero-meta",
          {
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          1
        );

      // Subtle floating animation on the orbit badge
      gsap.to(".hero-orbit", {
        rotate: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });

      // Parallax on scroll
      gsap.to(".hero-line", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
      gsap.to(".hero-side", {
        yPercent: -30,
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

  const words = PROFILE.name.split(" ");

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between pt-32 pb-10 px-6 lg:px-10 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Glow */}
      <div className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-lime/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[360px] w-[360px] rounded-full bg-amber/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] w-full">
        {/* Top eyebrow */}
        <div className="hero-eyebrow flex items-center justify-between mb-10 lg:mb-16">
          <span className="tag-pill">
            <span className="dot" />
            {PROFILE.availability}
          </span>
          <span className="hidden md:flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span>{PROFILE.location}</span>
            <span className="h-px w-8 bg-border" />
            <span>2026 / Showreel</span>
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-[15vw] md:text-[12vw] lg:text-[10.5vw] leading-[0.86] tracking-[-0.03em] text-bone">
          <span className="hero-line block overflow-hidden">
            {words.map((w, i) => (
              <span
                key={i}
                className="word inline-block mr-[0.18em] last:mr-0"
              >
                {w}
              </span>
            ))}
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="word inline-block italic text-lime">
              builds
            </span>{" "}
            <span className="word inline-block">fast,</span>
          </span>
          <span className="hero-line block overflow-hidden">
            <span className="word inline-block">considered</span>{" "}
            <span className="word inline-block italic text-amber">
              software.
            </span>
          </span>
        </h1>

        {/* Sub-row */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="hero-tag max-w-xl text-base lg:text-lg text-muted-foreground leading-relaxed text-balance">
              {PROFILE.tagline}
            </p>
            <div className="hero-cta mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.4}>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#work")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group inline-flex items-center gap-3 rounded-full bg-lime text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
                >
                  See selected work
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm text-bone hover:border-lime/60 hover:text-lime transition-colors"
                >
                  Start a conversation
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Orbit */}
          <div className="hero-side lg:col-span-5 flex lg:justify-end">
            <div className="relative h-40 w-40 lg:h-48 lg:w-48">
              <svg
                className="hero-orbit absolute inset-0"
                viewBox="0 0 200 200"
                fill="none"
              >
                <defs>
                  <path
                    id="orbitPath"
                    d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                    fill="none"
                  />
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="2 4"
                />
                <circle
                  cx="100"
                  cy="100"
                  r="60"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <text fill="var(--muted-foreground)" fontSize="9" letterSpacing="3">
                  <textPath
                    href="#orbitPath"
                    startOffset="0"
                    className="font-mono uppercase"
                  >
                    FULL-STACK · INTERFACE ENGINEER · MOTION SYSTEMS ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-mono text-[10px] uppercase tracking-widest text-lime text-center leading-tight">
                  Open
                  <br />
                  to work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats / footer of hero */}
      <div className="relative mx-auto max-w-[1600px] w-full mt-16 lg:mt-24">
        <div className="hero-meta section-line mb-6" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          {PROFILE.stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <span className="hero-meta font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <ArrowDown className="h-3 w-3 animate-bounce" />
            Scroll to explore
          </span>
          <span className="hero-meta font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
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
            el.textContent =
              Math.floor(counter.v).toLocaleString() + suffix;
          }
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="hero-stat">
      <div className="font-display text-4xl lg:text-5xl text-bone tabular-nums">
        <span className="stat-num">0{suffix}</span>
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
