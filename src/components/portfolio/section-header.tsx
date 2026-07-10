"use client";

import { type ReactNode } from "react";
import AnimatedHeading from "./animated-heading";

type Props = {
  num: string;
  eyebrow: string;
  heading: ReactNode;
  intro?: ReactNode;
  className?: string;
};

/**
 * Consistent section header used across all pages:
 * - numbered eyebrow [ 0X ] Label
 * - large display heading with word-by-word reveal
 * - optional intro paragraph
 */
export default function SectionHeader({
  num,
  eyebrow,
  heading,
  intro,
  className = "",
}: Props) {
  return (
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16 lg:mb-24 ${className}`}>
      <div className="lg:col-span-8">
        <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
          [ {num} ] {eyebrow}
        </span>
        <AnimatedHeading className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold">
          {heading}
        </AnimatedHeading>
      </div>
      {intro && (
        <div className="lg:col-span-4 lg:pl-6">
          <p className="text-muted-foreground leading-relaxed text-balance max-w-md">
            {intro}
          </p>
        </div>
      )}
    </div>
  );
}
