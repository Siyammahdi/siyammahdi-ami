"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Simple following dot cursor that works with default browser cursor.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    // Initial position off-screen so it doesn't flash at 0,0
    gsap.set(dot, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xToDot = gsap.quickTo(dot, "x", {
      duration: 0.15,
      ease: "power3.out",
    });
    const yToDot = gsap.quickTo(dot, "y", {
      duration: 0.15,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      gsap.to(dot, { opacity: 1, duration: 0.3 });
      xToDot(e.clientX);
      yToDot(e.clientY);
    };

    window.addEventListener("mousemove", onMove);

    const onLeaveWindow = () =>
      gsap.to(dot, { opacity: 0, duration: 0.3 });
    document.addEventListener("mouseleave", onLeaveWindow);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, []);

  return (
    <div ref={dotRef} className="cursor-dot" aria-hidden />
  );
}
