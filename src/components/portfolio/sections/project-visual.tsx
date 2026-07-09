"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Project = {
  id: string;
  name: string;
  accent: string;
};

/**
 * Pure SVG abstract composition for a project — no external images,
 * keeps the aesthetic consistent across all case studies.
 */
export default function ProjectVisual({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const accent = project.accent;

  useGSAP(
    () => {
      gsap.from(".visual-svg", {
        scale: 0.96,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 85%",
        },
      });

      // Gentle parallax on the shapes
      gsap.to(".visual-shape", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden bg-ink ${className}`}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accent}33, transparent 60%)`,
        }}
      />
      <svg
        className="visual-svg relative w-full h-full"
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`g-${project.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={accent} stopOpacity="0.5" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <pattern
            id={`p-${project.id}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 10 L 20 10 M 10 0 L 10 20"
              stroke={accent}
              strokeOpacity="0.15"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#p-${project.id})`} />
        <circle
          className="visual-shape"
          cx="120"
          cy="120"
          r="80"
          fill={`url(#g-${project.id})`}
        />
        <circle
          className="visual-shape"
          cx="280"
          cy="140"
          r="40"
          fill="none"
          stroke={accent}
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle cx="320" cy="80" r="6" fill={accent} />
        <path
          d="M 40 200 Q 150 120 360 180"
          stroke={accent}
          strokeWidth="1.5"
          fill="none"
          strokeOpacity="0.7"
        />
        <text
          x="20"
          y="235"
          fill="var(--muted-foreground)"
          fontSize="9"
          fontFamily="var(--font-geist-mono)"
          letterSpacing="2"
          className="uppercase"
        >
          {project.name} / case
        </text>
      </svg>
    </div>
  );
}
