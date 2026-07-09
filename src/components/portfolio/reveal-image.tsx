"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imageClassName?: string;
  /** Direction the emerald clip wipes: "up" | "down" | "left" | "right" */
  direction?: "up" | "down" | "left" | "right";
  /** Delay before the reveal starts (seconds) */
  delay?: number;
  priority?: boolean;
  sizes?: string;
};

/**
 * Creative image reveal: an emerald overlay clip-wipes away to reveal
 * the image underneath, while the image itself does a subtle scale-down.
 * Triggers on scroll into view.
 */
export default function RevealImage({
  src,
  alt,
  width = 1200,
  height = 800,
  className = "",
  imageClassName = "",
  direction = "up",
  delay = 0,
  priority = false,
  sizes,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const clip = clipRef.current;
      const imgWrap = imgWrapRef.current;
      if (!clip || !imgWrap) return;

      // Set initial states
      const clipFrom =
        direction === "up"
          ? { scaleY: 1 }
          : direction === "down"
          ? { scaleY: 1 }
          : direction === "left"
          ? { scaleX: 1 }
          : { scaleX: 1 };

      const clipTo =
        direction === "up"
          ? { scaleY: 0, transformOrigin: "top" }
          : direction === "down"
          ? { scaleY: 0, transformOrigin: "bottom" }
          : direction === "left"
          ? { scaleX: 0, transformOrigin: "left" }
          : { scaleX: 0, transformOrigin: "right" };

      gsap.set(clip, {
        ...clipFrom,
        transformOrigin: clipTo.transformOrigin,
      });
      gsap.set(imgWrap, { scale: 1.25 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 85%",
        },
        delay,
      });

      tl.to(clip, {
        ...clipTo,
        duration: 1.1,
        ease: "power4.inOut",
      }).to(
        imgWrap,
        {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
        },
        0
      );
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className={`img-reveal-wrap ${className}`}>
      <div ref={imgWrapRef} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover ${imageClassName}`}
        />
      </div>
      <div
        ref={clipRef}
        className="img-reveal-clip"
        style={{ background: "var(--emerald)" }}
      />
    </div>
  );
}
