"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  children: ReactNode;
  className?: string;
  /** When true, animates on mount instead of scroll — use for above-the-fold content. */
  onMount?: boolean;
  delay?: number;
  as?: React.ElementType;
};

/**
 * Wraps a heading and animates each `.word` span upward into view,
 * either on mount (for hero sections) or on scroll-into-view.
 *
 * Expected markup: words wrapped in <span className="word">...</span>.
 */
export default function AnimatedHeading({
  children,
  className = "",
  onMount = false,
  delay = 0,
  as: Tag = "h2",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll(".word");
      if (!words || words.length === 0) return;

      gsap.from(words, {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.06,
        ease: "power4.out",
        delay,
        scrollTrigger: onMount
          ? undefined
          : {
              trigger: ref.current,
              start: "top 85%",
            },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
