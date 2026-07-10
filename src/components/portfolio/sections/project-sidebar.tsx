"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Magnetic from "../magnetic";
import ProjectLinks from "../project-links";

/**
 * Sticky sidebar (desktop) / inline (mobile) showing project metadata.
 */
export default function ProjectSidebar({
  project,
}: {
  project: {
    slug: string;
    category: string;
    year: string;
    role: string;
    duration: string;
    client: string;
    tags: string[];
    githubUrl?: string;
    liveUrl?: string;
  };
}) {
  return (
    <aside className="lg:sticky lg:top-32 space-y-8">
      <div className="space-y-px bg-border border border-border rounded-2xl overflow-hidden">
        <SidebarRow k="Category" v={project.category} />
        <SidebarRow k="Year" v={project.year} />
        <SidebarRow k="Role" v={project.role} />
        <SidebarRow k="Duration" v={project.duration} />
        <SidebarRow k="Client" v={project.client} />
      </div>

      <div>
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
          Stack
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-bone"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      {(project.githubUrl || project.liveUrl) && (
        <div>
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
            Links
          </div>
          <div className="flex flex-col gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border px-4 py-3 hover:border-emerald/60 hover:bg-card/40 transition-colors"
              >
                <span className="flex items-center gap-2 text-sm text-bone group-hover:text-emerald transition-colors">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  Source Code
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald group-hover:rotate-45 transition-all" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border px-4 py-3 hover:border-emerald/60 hover:bg-card/40 transition-colors"
              >
                <span className="flex items-center gap-2 text-sm text-bone group-hover:text-emerald transition-colors">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  Live Demo
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-emerald group-hover:rotate-45 transition-all" />
              </a>
            )}
          </div>
        </div>
      )}

      <Magnetic strength={0.3}>
        <Link
          href="/work"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald transition-colors"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to all work
        </Link>
      </Magnetic>
    </aside>
  );
}

function SidebarRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 bg-ink px-5 py-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {k}
      </span>
      <span className="text-sm text-bone text-right">{v}</span>
    </div>
  );
}

export function NextProjectLink({
  next,
}: {
  next: { slug: string; name: string };
}) {
  return (
    <Magnetic strength={0.4}>
      <Link
        href={`/work/${next.slug}`}
        className="group block border-t border-border pt-10"
      >
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
          Next project
          <ArrowUpRight className="h-3 w-3" />
        </div>
        <div className="font-sans-display text-4xl md:text-6xl lg:text-7xl text-bone group-hover:text-emerald transition-colors duration-500 font-semibold tracking-[-0.04em]">
          {next.name}
        </div>
      </Link>
    </Magnetic>
  );
}
