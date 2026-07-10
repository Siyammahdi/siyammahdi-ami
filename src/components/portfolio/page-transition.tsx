"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/**
 * Premium page transition overlay.
 *
 * Uses useLayoutEffect to synchronously cover the screen BEFORE the
 * browser paints the new page — this prevents any flash of new content.
 * The overlay is always in the DOM, just hidden by default.
 */
export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);
  const pathname = usePathname();

  useLayoutEffect(() => {
    // Skip transition on initial mount
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    const label = labelRef.current;
    const line = lineRef.current;
    if (!overlay || !curtain || !label || !line) return;

    // INSTANTLY cover the screen — this runs before paint, so no flash
    gsap.set(overlay, { display: "flex", opacity: 1, zIndex: 9998 });
    gsap.set(curtain, { scaleY: 1, transformOrigin: "bottom", opacity: 1 });
    gsap.set(label, { opacity: 0, y: 20 });
    gsap.set(line, { scaleX: 0, transformOrigin: "left" });

    // Use a tiny timeout to ensure the cover is painted before we animate
    const tl = gsap.timeline({
      delay: 0.05,
      onComplete: () => {
        gsap.set(overlay, { display: "none" });
      },
    });

    // Phase 1: line draws across + label fades in
    tl.to(line, { scaleX: 1, duration: 0.4, ease: "power3.out" }).to(
      label,
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
      0.1
    );

    // Phase 2: hold
    tl.to({}, { duration: 0.3 });

    // Phase 3: curtain lifts to reveal new page
    tl.to(curtain, {
      scaleY: 0,
      transformOrigin: "top",
      duration: 0.6,
      ease: "power4.inOut",
    })
      .to(
        label,
        { opacity: 0, y: -20, duration: 0.3, ease: "power2.in" },
        "-=0.4"
      )
      .to(
        line,
        {
          scaleX: 0,
          transformOrigin: "right",
          duration: 0.3,
          ease: "power2.in",
        },
        "-=0.3"
      );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9998] flex items-center justify-center"
      style={{ display: "none", pointerEvents: "none" }}
      aria-hidden
    >
      <div
        ref={curtainRef}
        className="absolute inset-0"
        style={{ background: "var(--ink)" }}
      />
      <div
        ref={lineRef}
        className="absolute top-1/2 left-0 right-0 h-px"
        style={{ background: "var(--emerald)" }}
      />
      <div ref={labelRef} className="relative z-10 flex flex-col items-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-emerald mb-4">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald animate-pulse mr-2 align-middle" />
          Loading
        </span>
        <span className="font-sans-display text-5xl md:text-7xl text-bone font-semibold tracking-[-0.04em]">
          Aarav{" "}
          <span className="italic font-display font-normal text-emerald">
            Mehta
          </span>
        </span>
      </div>
    </div>
  );
}
