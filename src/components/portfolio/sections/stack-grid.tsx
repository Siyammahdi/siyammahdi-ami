"use client";

import { ABOUT } from "@/lib/data/portfolio";
import TechIcon from "../tech-icon";

/**
 * Renders the tech stack as pills with icons.
 * Client component because TechIcon uses react-icons.
 */
export default function StackGrid() {
  return (
    <div className="flex flex-wrap gap-2">
      {ABOUT.stack.map((s) => (
        <span
          key={s}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-base text-bone hover:border-emerald/60 hover:text-emerald transition-colors"
        >
          <TechIcon name={s} className="h-5 w-5" />
          {s}
        </span>
      ))}
    </div>
  );
}
