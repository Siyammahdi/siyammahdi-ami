"use client";

import { Github, ExternalLink } from "lucide-react";
import Magnetic from "./magnetic";

type Props = {
  githubUrl?: string;
  liveUrl?: string;
  variant?: "row" | "card" | "sidebar";
  className?: string;
};

/**
 * GitHub + Live link buttons for projects.
 * variant="row" — compact, for list rows
 * variant="card" — for tabbed project cards
 * variant="sidebar" — for project detail sidebar
 */
export default function ProjectLinks({
  githubUrl,
  liveUrl,
  variant = "row",
  className = "",
}: Props) {
  if (!githubUrl && !liveUrl) return null;

  const sizeClasses =
    variant === "sidebar"
      ? "h-11 w-11"
      : variant === "card"
      ? "h-9 w-9"
      : "h-10 w-10";

  const iconSize =
    variant === "sidebar" ? "h-4 w-4" : variant === "card" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {githubUrl && (
        <Magnetic strength={0.3}>
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label="View source on GitHub"
            className={`group inline-flex ${sizeClasses} items-center justify-center rounded-full border border-border text-muted-foreground hover:border-emerald/60 hover:text-emerald hover:bg-emerald/10 transition-all duration-300`}
          >
            <Github className={iconSize} />
          </a>
        </Magnetic>
      )}
      {liveUrl && (
        <Magnetic strength={0.3}>
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Visit live site"
            className={`group inline-flex ${sizeClasses} items-center justify-center rounded-full border border-border text-muted-foreground hover:border-emerald/60 hover:text-emerald hover:bg-emerald/10 transition-all duration-300`}
          >
            <ExternalLink className={iconSize} />
          </a>
        </Magnetic>
      )}
    </div>
  );
}
