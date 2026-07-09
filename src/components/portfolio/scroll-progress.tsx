"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Slim top-of-viewport scroll progress bar in emerald.
 * Reads from window scroll because Lenis drives native scroll.
 */
export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (barRef.current) {
          gsap.to(barRef.current, {
            width: `${self.progress * 100}%`,
            duration: 0.2,
            ease: "power2.out",
            overwrite: true,
          });
        }
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[55] pointer-events-none">
      <div
        ref={barRef}
        className="h-full bg-emerald/80"
        style={{ width: "0%" }}
      />
    </div>
  );
}
