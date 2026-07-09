"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/lib/data/portfolio";

gsap.registerPlugin(useGSAP);

export default function Loader({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        onComplete: () => {
          // Slide the loader away then unmount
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

      const counter = { v: 0 };
      tl.to(
        counter,
        {
          v: 100,
          duration: 2.1,
          ease: "power2.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(
                Math.floor(counter.v)
              ).padStart(3, "0");
            }
            if (barRef.current) {
              barRef.current.style.width = `${counter.v}%`;
            }
          },
        },
        0
      )
        .to(
          ".loader-line-1",
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          0.1
        )
        .to(
          ".loader-line-2",
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          0.25
        )
        .to(".loader-line-1, .loader-line-2", {
          opacity: 0.4,
          duration: 0.4,
        })
        .to(
          ".loader-meta",
          { opacity: 1, duration: 0.4, ease: "power2.out" },
          0.6
        )
        .to({}, { duration: 0.25 });
    },
    { scope: rootRef }
  );

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] bg-ink flex flex-col"
      aria-hidden
    >
      <div className="flex-1 flex flex-col justify-center px-6 lg:px-10">
        <div className="mx-auto max-w-[1600px] w-full">
          <p className="loader-meta opacity-0 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Aarav Mehta — Portfolio 2026
          </p>
          <h1 className="font-display text-[14vw] lg:text-[10vw] leading-[0.92] tracking-tight text-bone">
            <span className="block overflow-hidden">
              <span className="loader-line-1 inline-block translate-y-full opacity-0">
                Full-stack
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="loader-line-2 inline-block translate-y-full opacity-0 text-lime italic">
                engineer.
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 py-5 flex items-center justify-between">
          <span className="loader-meta opacity-0 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            Loading experience
          </span>
          <span className="font-mono text-2xl text-lime tabular-nums">
            <span ref={counterRef}>000</span>
            <span className="text-muted-foreground text-base ml-1">/100</span>
          </span>
        </div>
        <div
          ref={barRef}
          className="h-[2px] bg-lime"
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
}
