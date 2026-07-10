import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import WorkList from "@/components/portfolio/sections/work-list";
import TabbedProjects from "@/components/portfolio/sections/tabbed-projects";
import Magnetic from "@/components/portfolio/magnetic";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Aarav Mehta — full-stack engineering, design systems, and motion work for SaaS, commerce, and creative tools.",
};

export default function WorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-pad px-6 lg:px-10 pt-36 lg:pt-44 pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
                [ 02 ] Selected Work
              </span>
              <AnimatedHeading
                as="h1"
                onMount
                className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold"
              >
                <span className="split-line">
                  <span className="word inline-block">A small set of</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    shipped
                  </span>{" "}
                  <span className="word inline-block">products.</span>
                </span>
              </AnimatedHeading>
            </div>

            <div className="lg:col-span-4">
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Four recent projects spanning SaaS, headless commerce, creative
                tools, and internal platforms. Each has a full case study with
                context, decisions, and measurable impact.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <div>
                  <div className="font-display text-3xl text-bone">
                    {PROJECTS.length}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    Case studies
                  </div>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <div className="font-display text-3xl text-emerald">7+</div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    Years
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured list (existing) */}
      <section className="px-6 lg:px-10 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="flex items-baseline justify-between mb-6">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              [ 02.1 ] Featured projects
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {PROJECTS.length} case studies
            </span>
          </div>
          <WorkList />
        </div>
      </section>

      {/* Tabbed projects section (new) */}
      <TabbedProjects />

      {/* CTA */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Want the long-form deck?
            </span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl text-bone max-w-2xl leading-tight">
              Two more case studies are being written — ask for the full deck.
            </h2>
          </div>
          <Magnetic strength={0.4}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors whitespace-nowrap"
            >
              Request full deck
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
