"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/lib/data/portfolio";

/**
 * Premium cinematic loader — plays on EVERY page load.
 *
 * Design (the original concept the user liked, refined):
 * 1. Counter counts 000 → 100 while a thin progress bar fills
 * 2. Name reveals line-by-line (first name, then italic last name)
 * 3. Meta info fades in (role · location)
 * 4. Everything holds briefly, then the whole screen slides up as a curtain
 *
 * This is the ONLY loader — it handles both initial load and page
 * transitions, so the experience is consistent everywhere.
 *
 * The loader renders IMMEDIATELY (even during SSR) with the correct
 * initial visual state via inline styles, so there's no flash of
 * unstyled content before GSAP hydrates.
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    onDone();
  };

  useEffect(() => {
    const root = rootRef.current;
    const counter = counterRef.current;
    const bar = barRef.current;
    if (!root || !counter || !bar) {
      const t = setTimeout(() => finish(), 0);
      return () => clearTimeout(t);
    }

    // Set initial states (matches the inline styles, but ensures GSAP
    // knows the starting values)
    gsap.set(".loader-line-1, .loader-line-2", { yPercent: 110, opacity: 0 });
    gsap.set(".loader-meta", { opacity: 0, y: 10 });

    const counterObj = { v: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        // Curtain lifts up to reveal the page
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

    // Phase 1: Counter counts 0 → 100 with progress bar filling
    tl.to(
      counterObj,
      {
        v: 100,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
          const val = Math.floor(counterObj.v);
          counter.textContent = String(val).padStart(3, "0");
          bar.style.width = `${val}%`;
        },
      },
      0
    );

    // Phase 2: First name line slides up
    tl.to(
      ".loader-line-1",
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power4.out",
      },
      0.15
    );

    // Phase 3: Last name line slides up (italic, emerald)
    tl.to(
      ".loader-line-2",
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power4.out",
      },
      0.3
    );

    // Phase 4: Meta info fades in
    tl.to(
      ".loader-meta",
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
      },
      0.6
    );

    // Phase 5: Brief hold
    tl.to({}, { duration: 0.3 });

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[9999] flex flex-col"
      style={{ background: "var(--ink)" }}
      aria-hidden
    >
      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full blur-[140px]"
        style={{ background: "rgba(212, 255, 63, 0.05)" }}
      />

      {/* Center content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        {/* Name with line-by-line reveal — hidden via CSS class, animated by GSAP */}
        <h1 className="font-sans-display text-[14vw] sm:text-[12vw] lg:text-[9vw] leading-[0.9] tracking-[-0.045em] text-bone font-semibold text-center">
          <span className="block overflow-hidden">
            <span className="loader-line-1 inline-block opacity-0">
              {PROFILE.firstName}
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="loader-line-2 inline-block italic font-display font-normal text-emerald opacity-0">
              {PROFILE.lastName}
            </span>
          </span>
        </h1>

        {/* Meta — hidden initially */}
        <div className="loader-meta mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground text-center opacity-0">
          {PROFILE.role} · {PROFILE.location}
        </div>
      </div>

      {/* Bottom: counter + progress bar */}
      <div className="relative z-10 px-6 lg:px-10 pb-8">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-center justify-between mb-4">
            <span
              className="loader-meta font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center gap-2 opacity-0"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
              Portfolio · 2026
            </span>
            <span className="font-sans-display text-2xl text-emerald tabular-nums font-semibold tracking-[-0.02em]">
              <span ref={counterRef}>000</span>
              <span className="text-muted-foreground text-sm">/100</span>
            </span>
          </div>
          {/* Progress bar */}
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
        ◢ AM
      </div>
      <div className="absolute top-6 right-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-40">
        v7.0 ◣
      </div>
    </div>
  );
}
