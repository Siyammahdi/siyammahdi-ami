"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "@/lib/data/portfolio";
import RevealImage from "../reveal-image";
import ProjectLinks from "../project-links";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TabbedProjects() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState("all");

  useGSAP(
    () => {
      // Use fromTo with immediateRender: false and toggleActions to ensure
      // buttons are always visible, even if ScrollTrigger doesn't fire.
      // Also add a fallback: if the element is already in viewport on load,
      // animate immediately.
      const tabBar = rootRef.current?.querySelector(".tab-bar");
      if (!tabBar) return;

      const rect = tabBar.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight && rect.bottom > 0;

      if (inViewport) {
        // Already in viewport — animate immediately without ScrollTrigger
        gsap.fromTo(
          ".tab-btn",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "power3.out",
            delay: 0.3,
          }
        );
      } else {
        // Below viewport — use ScrollTrigger
        gsap.fromTo(
          ".tab-btn",
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".tab-bar",
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    },
    { scope: rootRef }
  );

  const filtered =
    activeTab === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryGroup === activeTab);

  const handleTabChange = (tabId: string) => {
    if (tabId === activeTab) return;
    // Animate cards out then in
    gsap.to(".tab-card", {
      y: 20,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setActiveTab(tabId);
        // Animate new cards in on next frame
        requestAnimationFrame(() => {
          gsap.fromTo(
            ".tab-card",
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
            }
          );
        });
      },
    });
  };

  return (
    <section
      ref={rootRef}
      className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
              [ 02.2 ] All Projects
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-bone">
              Browse by <span className="italic font-display font-normal text-emerald">category</span>.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Filter the full project catalogue by type. Each card links to a
              detailed case study with challenge, solution, and measurable
              impact.
            </p>
          </div>
        </div>

        {/* Tab bar */}
        <div className="tab-bar flex flex-wrap gap-2 mb-10 pb-6 border-b border-border">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleTabChange(cat.id)}
              className={`tab-btn group relative rounded-full px-5 py-2.5 text-sm border transition-all duration-300 ${
                activeTab === cat.id
                  ? "border-emerald bg-emerald text-ink font-medium"
                  : "border-border text-muted-foreground hover:text-bone hover:border-bone/30"
              }`}
            >
              {cat.label}
              <span className="ml-2 font-mono text-[10px] opacity-60">
                {cat.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categoryGroup === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <Link
              key={p.id}
              href={`/work/${p.slug}`}
              className="tab-card group relative flex flex-col border border-border bg-card overflow-hidden hover:border-emerald/40 transition-colors duration-500"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <RevealImage
                  src={p.thumbnail}
                  alt={p.name}
                  width={640}
                  height={400}
                  direction="up"
                  className="absolute inset-0"
                  imageClassName="group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-bone bg-ink/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {p.index}
                  </span>
                </div>
                <div className="absolute top-4 right-4 z-10">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-emerald bg-ink/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    {p.year}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 p-6">
                <div className="mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                    {p.category}
                  </span>
                </div>
                <h3 className="font-sans-display text-2xl text-bone mb-3 group-hover:text-emerald transition-colors duration-500 font-semibold tracking-[-0.03em]">
                  {p.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4 line-clamp-2">
                  {p.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer with role, links, and arrow */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {p.role}
                  </span>
                  <div className="flex items-center gap-2">
                    <ProjectLinks
                      githubUrl={p.githubUrl}
                      liveUrl={p.liveUrl}
                      variant="card"
                    />
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-bone group-hover:bg-emerald group-hover:text-ink group-hover:border-emerald transition-all duration-500">
                      <ArrowUpRight className="h-3.5 w-3.5 group-hover:rotate-45 transition-transform duration-500" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
