"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP);

/**
 * Premium loader — a cinematic intro:
 * 1. Animated SVG path draws across the screen (like a signature)
 * 2. Name letters cascade in one by one
 * 3. A progress counter counts 0→100 with a filling bar
 * 4. Everything collapses into a curtain that lifts to reveal the page
 *
 * Only plays once per session (sessionStorage guarded).
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [state] = useState(() => {
    if (typeof window === "undefined") return { show: false, done: false };
    const seen = sessionStorage.getItem("loader-seen-v5");
    if (seen) return { show: false, done: true };
    sessionStorage.setItem("loader-seen-v5", "1");
    return { show: true, done: false };
  });
  const [hidden, setHidden] = useState(state.done);

  useEffect(() => {
    if (state.done) {
      onDone();
    }
  }, [state.done, onDone]);

  useGSAP(
    () => {
      if (!state.show || !rootRef.current) return;

      const path = pathRef.current;
      const counter = counterRef.current;
      const bar = barRef.current;
      const root = rootRef.current;
      if (!path || !counter || !bar) return;

      // Set up path drawing animation
      const pathLength = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      const counterObj = { v: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          // Final curtain lift
          gsap.to(root, {
            yPercent: -100,
            duration: 1,
            ease: "power4.inOut",
            onComplete: () => {
              setHidden(true);
              onDone();
            },
          });
        },
      });

      // Phase 1: SVG path draws across (0 → 40%)
      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: "power2.inOut",
      });

      // Phase 2: name letters cascade in (starts at 0.3s)
      tl.from(
        ".loader-letter",
        {
          yPercent: 120,
          opacity: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: "power4.out",
        },
        0.3
      );

      // Phase 3: counter counts up (0 → 100) over the whole sequence
      tl.to(
        counterObj,
        {
          v: 100,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counter) {
              counter.textContent = String(Math.floor(counterObj.v)).padStart(
                3,
                "0"
              );
            }
            if (bar) {
              bar.style.width = `${counterObj.v}%`;
            }
          },
        },
        0
      );

      // Phase 4: meta info fades in
      tl.from(
        ".loader-meta",
        {
          opacity: 0,
          y: 10,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out",
        },
        0.8
      );

      // Phase 5: brief hold
      tl.to({}, { duration: 0.3 });

      // Phase 6: collapse everything for the curtain lift
      tl.to(".loader-letter", {
        yPercent: -120,
        opacity: 0,
        duration: 0.5,
        stagger: 0.03,
        ease: "power3.in",
      })
        .to(
          ".loader-meta",
          {
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          },
          "<"
        )
        .to(
          path,
          {
            strokeDashoffset: -pathLength,
            duration: 0.5,
            ease: "power2.in",
          },
          "<"
        );
    },
    { scope: rootRef, dependencies: [state.show] }
  );

  if (hidden || !state.show) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex flex-col"
      style={{ background: "var(--ink)" }}
      aria-hidden
    >
      {/* Animated SVG path — a flowing signature line */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M 0 450 Q 360 200 720 450 T 1440 450"
          fill="none"
          stroke="var(--emerald)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {/* Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full blur-[120px]"
        style={{ background: "rgba(212, 255, 63, 0.08)" }}
      />

      {/* Center content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {/* Name with letter-by-letter reveal */}
        <h1 className="font-sans-display text-[16vw] sm:text-[12vw] lg:text-[9vw] leading-[0.9] tracking-[-0.04em] text-bone font-semibold flex overflow-hidden">
          {PROFILE.firstName.split("").map((letter, i) => (
            <span key={`f-${i}`} className="loader-letter inline-block">
              {letter}
            </span>
          ))}
          <span className="loader-letter inline-block w-[0.2em]" />
          {PROFILE.lastName.split("").map((letter, i) => (
            <span
              key={`l-${i}`}
              className="loader-letter inline-block italic font-display font-normal text-emerald"
            >
              {letter}
            </span>
          ))}
        </h1>

        {/* Meta */}
        <div className="loader-meta mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground text-center">
          {PROFILE.role} · {PROFILE.location}
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="relative z-10 px-6 lg:px-10 pb-8">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center justify-between mb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="loader-meta">Portfolio · 2026</span>
            <span className="font-sans-display text-2xl text-emerald tabular-nums font-semibold">
              <span ref={counterRef}>000</span>
              <span className="text-muted-foreground text-sm">/100</span>
            </span>
          </div>
          {/* Progress bar track */}
          <div className="h-px w-full bg-border relative overflow-hidden">
            <div
              ref={barRef}
              className="absolute top-0 left-0 h-full"
              style={{ width: "0%", background: "var(--emerald)" }}
            />
          </div>
        </div>
      </div>

      {/* Corner ticks */}
      <div className="absolute top-6 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-50">
        ◢ AM
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-50">
        v5.0 ◣
      </div>
    </div>
  );
}
