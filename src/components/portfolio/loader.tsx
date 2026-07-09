"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP);

/**
 * Creative loader — 3×6 grid of emerald cells that cascade in,
 * spell out the name, then wipe away as a curtain.
 * Only plays once per session (guarded by sessionStorage).
 */
export default function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  // Determine if the loader should show on initial render — avoids
  // setState-in-effect cascading render warnings.
  const [state] = useState(() => {
    if (typeof window === "undefined") return { show: false, done: false };
    const seen = sessionStorage.getItem("loader-seen");
    if (seen) return { show: false, done: true };
    sessionStorage.setItem("loader-seen", "1");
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

      sessionStorage.setItem("loader-seen", "1");

      const cells = rootRef.current.querySelectorAll(".loader-cell");
      const total = cells.length;

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(rootRef.current, {
            yPercent: -100,
            duration: 0.9,
            ease: "power4.inOut",
            onComplete: () => {
              setHidden(true);
              onDone();
            },
          });
        },
      });

      // Phase 1: cells cascade in from center outward
      tl.set(cells, { opacity: 0, scale: 0, borderRadius: "50%" });
      tl.to(cells, {
        opacity: 1,
        scale: 1,
        borderRadius: "2px",
        duration: 0.5,
        stagger: {
          each: 0.04,
          from: "center",
        },
        ease: "power3.out",
      });

      // Phase 2: name fades in over the grid
      tl.from(
        ".loader-name-line",
        {
          yPercent: 110,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
        },
        "-=0.3"
      ).from(
        ".loader-meta",
        {
          opacity: 0,
          y: 10,
          duration: 0.5,
          ease: "power2.out",
        },
        "-=0.2"
      );

      // Phase 3: cells morph — shrink to bars then vanish
      tl.to(cells, {
        scaleY: 0.1,
        opacity: 0.3,
        duration: 0.3,
        stagger: {
          each: 0.02,
          from: "edges",
        },
        ease: "power2.in",
      });

      // Phase 4: brief hold
      tl.to({}, { duration: 0.2 });
    },
    { scope: rootRef, dependencies: [state.show] }
  );

  if (hidden || !state.show) return null;

  const cells = Array.from({ length: 18 });

  return (
    <div
      ref={rootRef}
      className="loader-screen"
      aria-hidden
    >
      {/* Animated grid backdrop */}
      <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <div className="loader-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
          {cells.map((_, i) => (
            <div key={i} className="loader-cell" />
          ))}
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="loader-meta font-mono text-[11px] uppercase tracking-[0.4em] text-emerald mb-6 opacity-0">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald animate-pulse mr-3 align-middle" />
          Portfolio · 2026
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tight text-bone overflow-hidden">
          <span className="split-line">
            <span className="loader-name-line inline-block">
              {PROFILE.firstName}
            </span>{" "}
            <span className="loader-name-line inline-block italic text-emerald">
              {PROFILE.lastName}
            </span>
          </span>
        </h1>
        <div className="loader-meta mt-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground opacity-0">
          {PROFILE.role} · {PROFILE.location}
        </div>
      </div>

      {/* Corner ticks */}
      <div className="absolute top-8 left-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        ◢ INIT
      </div>
      <div className="absolute top-8 right-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        v3.0 ◣
      </div>
      <div className="absolute bottom-8 left-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        ◥ ED. EMERALD
      </div>
      <div className="absolute bottom-8 right-8 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        LOAD ◤
      </div>
    </div>
  );
}
