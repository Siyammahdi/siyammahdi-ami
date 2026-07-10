"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/lib/data/portfolio";

/**
 * Cinematic premium loader.
 *
 * Design:
 * - A canvas of particles/orbs that assemble into a grid
 * - Name types in letter-by-letter with a blinking cursor
 * - A circular progress ring fills 0→100
 * - A horizontal bar tracks the same progress
 * - Everything lifts as a curtain to reveal the page
 *
 * The loader is mounted on every page load but only PLAYS once per
 * browser session (sessionStorage). On subsequent loads it's instantly
 * hidden.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  // Compute initial state synchronously — if already seen, skip entirely.
  // This avoids any setState-in-effect.
  const initialSeen =
    typeof window !== "undefined" &&
    sessionStorage.getItem("loader-seen-v6");
  const [visible, setVisible] = useState(!initialSeen);
  // Track whether onDone has been called to prevent double-calls
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    onDone();
  };

  useEffect(() => {
    // If already seen, finish immediately (no animation) — defer to avoid
    // calling setState synchronously in the effect
    if (initialSeen) {
      const t = setTimeout(() => finish(), 0);
      return () => clearTimeout(t);
    }
    sessionStorage.setItem("loader-seen-v6", "1");

    const root = rootRef.current;
    const ring = ringRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    if (!root || !ring || !counter || !bar) {
      const t = setTimeout(() => finish(), 0);
      return () => clearTimeout(t);
    }

    // Ring setup
    const ringLength = 2 * Math.PI * 35;
    gsap.set(ring, {
      strokeDasharray: ringLength,
      strokeDashoffset: ringLength,
    });

    // Grid cells animation
    const cells = root.querySelectorAll(".loader-cell");
    gsap.set(cells, { opacity: 0, scale: 0, borderRadius: "50%" });

    // Typing animation for the name
    const letters = root.querySelectorAll(".loader-letter");
    gsap.set(letters, { opacity: 0 });

    const counterObj = { v: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(root, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
          onComplete: () => {
            setVisible(false);
            finish();
          },
        });
      },
    });

    // Phase 1: Grid cells cascade in from random positions
    tl.to(cells, {
      opacity: 0.5,
      scale: 1,
      borderRadius: "3px",
      duration: 0.6,
      stagger: { each: 0.015, from: "random" },
      ease: "power3.out",
    });

    // Phase 2: Name types in letter by letter
    tl.to(
      letters,
      {
        opacity: 1,
        duration: 0.05,
        stagger: 0.08,
        ease: "none",
      },
      0.3
    );

    // Blinking cursor
    if (cursorRef.current) {
      tl.to(
        cursorRef.current,
        { opacity: 1, duration: 0.01 },
        0.3
      ).to(
        cursorRef.current,
        {
          opacity: 0,
          duration: 0.3,
          repeat: 4,
          yoyo: true,
          ease: "none",
        },
        0.3
      );
    }

    // Phase 3: Progress ring + counter + bar (0→100)
    tl.to(
      ring,
      {
        strokeDashoffset: 0,
        duration: 2.4,
        ease: "power2.inOut",
      },
      0
    );

    tl.to(
      counterObj,
      {
        v: 100,
        duration: 2.4,
        ease: "power2.inOut",
        onUpdate: () => {
          const val = Math.floor(counterObj.v);
          if (counter) {
            counter.textContent = String(val).padStart(3, "0");
          }
          if (bar) {
            bar.style.width = `${val}%`;
          }
        },
      },
      0
    );

    // Phase 4: Meta info fades in
    tl.from(
      ".loader-meta",
      {
        opacity: 0,
        y: 8,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      },
      1.2
    );

    // Phase 5: Grid cells dissolve
    tl.to(
      cells,
      {
        opacity: 0,
        scale: 0,
        duration: 0.4,
        stagger: { each: 0.01, from: "edges" },
        ease: "power2.in",
      },
      2.8
    );

    // Phase 6: Name slides up
    tl.to(
      ".loader-name",
      { y: -30, opacity: 0, duration: 0.5, ease: "power3.in" },
      2.8
    );

    tl.to(
      ".loader-meta",
      { opacity: 0, duration: 0.3, ease: "power2.in" },
      2.8
    );

    tl.to(
      ".loader-progress",
      { opacity: 0, duration: 0.3, ease: "power2.in" },
      2.8
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  // Build the grid cells (10x6 = 60 cells)
  const cells = Array.from({ length: 60 });

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "var(--ink)" }}
      aria-hidden
    >
      {/* Background grid of cells */}
      <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
        <div
          className="grid gap-[8px]"
          style={{
            gridTemplateColumns: "repeat(10, 1fr)",
            gridTemplateRows: "repeat(6, 1fr)",
          }}
        >
          {cells.map((_, i) => (
            <div
              key={i}
              className="loader-cell"
              style={{
                width: "10px",
                height: "10px",
                background: "var(--emerald)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full blur-[150px]"
        style={{ background: "rgba(212, 255, 63, 0.06)" }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center px-6">
        {/* Name with typing effect */}
        <h1 className="loader-name font-sans-display text-[12vw] sm:text-[10vw] lg:text-[7vw] leading-[0.9] tracking-[-0.04em] text-bone font-semibold flex items-center">
          {PROFILE.firstName.split("").map((letter, i) => (
            <span key={`f-${i}`} className="loader-letter inline-block">
              {letter}
            </span>
          ))}
          <span className="loader-letter inline-block w-[0.15em]" />
          {PROFILE.lastName.split("").map((letter, i) => (
            <span
              key={`l-${i}`}
              className="loader-letter inline-block italic font-display font-normal text-emerald"
            >
              {letter}
            </span>
          ))}
          {/* Blinking cursor */}
          <span
            ref={cursorRef}
            className="inline-block w-[3px] h-[0.8em] ml-2 bg-emerald"
            style={{ opacity: 0 }}
          />
        </h1>

        {/* Meta */}
        <div className="loader-meta mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground text-center">
          {PROFILE.role} · {PROFILE.location}
        </div>

        {/* Progress ring + counter */}
        <div className="loader-progress mt-12 flex items-center gap-8">
          {/* Circular progress ring */}
          <div className="relative">
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
              />
              <circle
                ref={ringRef}
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="var(--emerald)"
                strokeWidth="2"
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
              />
            </svg>
          </div>

          {/* Counter */}
          <div className="font-sans-display text-5xl text-emerald tabular-nums font-semibold tracking-[-0.02em]">
            <span ref={counterRef}>000</span>
            <span className="text-muted-foreground text-lg">/100</span>
          </div>
        </div>
      </div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-6 lg:px-10 pb-8">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center justify-between mb-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="loader-meta flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
              Portfolio · 2026
            </span>
            <span className="loader-meta">Ed. Noir · v6.0</span>
          </div>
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
      <div className="absolute top-6 left-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-40">
        ◢ INIT
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-40">
        v6.0 ◣
      </div>
    </div>
  );
}
