"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/**
 * Animated full-screen overlay that wipes on route change.
 * Lime stripe + bone fill, then collapses to reveal the new page.
 */
export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const stripeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const overlay = overlayRef.current;
    const stripe = stripeRef.current;
    const label = labelRef.current;
    if (!overlay || !stripe || !label) return;

    // Build the "in" animation on mount of this effect (i.e., on route change)
    const tl = gsap.timeline();

    // Reset state
    gsap.set(overlay, { yPercent: 100, opacity: 1 });
    gsap.set(stripe, { scaleY: 0, transformOrigin: "bottom" });
    gsap.set(label, { opacity: 0, y: 12 });

    // Animate in
    tl.to(overlay, {
      yPercent: 0,
      duration: 0.55,
      ease: "power4.inOut",
    })
      .to(
        stripe,
        {
          scaleY: 1,
          duration: 0.35,
          ease: "power3.out",
        },
        0
      )
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
        },
        0.15
      )
      // Hold briefly
      .to({}, { duration: 0.18 })
      // Animate out (wipe up)
      .to(overlay, {
        yPercent: -100,
        duration: 0.55,
        ease: "power4.inOut",
      })
      .to(
        label,
        {
          opacity: 0,
          y: -12,
          duration: 0.25,
          ease: "power2.in",
        },
        "-=0.4"
      );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      className="page-transition-overlay flex items-center justify-center"
      aria-hidden
    >
      <div
        ref={stripeRef}
        className="absolute top-0 left-0 right-0 h-1 bg-emerald"
      />
      <div
        ref={labelRef}
        className="font-display text-6xl md:text-8xl text-bone italic"
      >
        <span className="text-emerald not-italic font-mono text-base align-top mr-3">
          ●
        </span>
        Aarav Mehta
      </div>
    </div>
  );
}
