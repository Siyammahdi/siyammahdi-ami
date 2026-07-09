"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Marquee({
  items,
  className = "",
  speed = 28,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(".marquee-inner", {
        xPercent: -50,
        ease: "none",
        repeat: -1,
        duration: speed,
      });
    },
    { scope: rootRef }
  );

  const renderItems = () => (
    <>
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="font-display text-3xl lg:text-5xl text-bone/80 italic pr-8 flex items-center"
        >
          <span className="text-emerald not-italic font-mono text-base mx-6">✦</span>
          {item}
        </span>
      ))}
    </>
  );

  return (
    <div
      ref={rootRef}
      className={`marquee-container relative overflow-hidden border-y border-border py-5 ${className}`}
    >
      <div className="marquee-inner inline-flex">
        <div className="marquee-track inline-flex">{renderItems()}</div>
        <div className="marquee-track inline-flex" aria-hidden>
          {renderItems()}
        </div>
      </div>
    </div>
  );
}
