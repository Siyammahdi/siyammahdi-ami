"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Magnetic from "../magnetic";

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
  };
}) {
  const next = project.slug;
  void next;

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
        <div className="font-display text-4xl md:text-6xl lg:text-7xl text-bone group-hover:text-emerald transition-colors duration-500">
          {next.name}
        </div>
      </Link>
    </Magnetic>
  );
}
