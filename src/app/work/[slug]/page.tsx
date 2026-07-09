import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import ProjectVisual from "@/components/portfolio/sections/project-visual";
import ProjectSidebar, {
  NextProjectLink,
} from "@/components/portfolio/sections/project-sidebar";
import Magnetic from "@/components/portfolio/magnetic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <>
      {/* Hero */}
      <section className="px-6 lg:px-10 pt-36 lg:pt-44 pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="flex items-center gap-3 mb-8 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <Link href="/work" className="hover:text-lime transition-colors">
              Work
            </Link>
            <span>/</span>
            <span className="text-lime">{project.index}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-9">
              <p className="font-mono text-[11px] uppercase tracking-widest text-amber mb-4">
                {project.category} · {project.year}
              </p>
              <AnimatedHeading
                as="h1"
                onMount
                className="font-display text-5xl md:text-7xl lg:text-9xl leading-[0.92] tracking-tight text-bone"
              >
                <span className="block overflow-hidden">
                  <span className="word inline-block">
                    {project.name.split(" ")[0]}
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="word inline-block italic text-lime">
                    {project.name.split(" ").slice(1).join(" ")}
                  </span>
                </span>
              </AnimatedHeading>
            </div>
            <div className="lg:col-span-3">
              <p className="text-bone text-lg leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual */}
      <section className="px-6 lg:px-10 mb-16 lg:mb-24">
        <div className="mx-auto max-w-[1600px] w-full">
          <ProjectVisual
            project={project}
            className="aspect-[16/9] w-full rounded-3xl border border-border"
          />
        </div>
      </section>

      {/* Body */}
      <section className="px-6 lg:px-10 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sidebar */}
          <div className="lg:col-span-3">
            <ProjectSidebar project={project} />
          </div>

          {/* Main */}
          <div className="lg:col-span-9 space-y-16 lg:space-y-24">
            {/* Description */}
            <div>
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-lime mb-4">
                Overview
              </h2>
              <p className="font-display text-2xl md:text-3xl lg:text-4xl text-bone leading-snug">
                {project.description}
              </p>
            </div>

            {/* Challenge / Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
                  Challenge
                </h3>
                <p className="text-bone/85 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
                  Solution
                </h3>
                <p className="text-bone/85 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Impact */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-lime mb-6">
                Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border rounded-2xl overflow-hidden">
                {project.impact.map((item, i) => (
                  <div
                    key={i}
                    className="bg-ink p-6 lg:p-8 flex items-start gap-4"
                  >
                    <span className="font-display text-3xl text-lime/30 leading-none">
                      0{i + 1}
                    </span>
                    <p className="text-bone/90 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-6">
                By the numbers
              </h3>
              <div className="grid grid-cols-3 gap-px bg-border border border-border rounded-2xl overflow-hidden">
                {project.metrics.map((m) => (
                  <div key={m.k} className="bg-ink p-6 lg:p-10 text-center">
                    <div className="font-display text-4xl lg:text-6xl text-lime tabular-nums">
                      {m.v}
                    </div>
                    <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      {m.k}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery placeholders */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-6">
                Process
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {project.gallery.map((g, i) => (
                  <div
                    key={i}
                    className="aspect-[4/5] rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
                      0{i + 1}
                    </span>
                    <span className="font-display text-2xl text-bone">{g}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="border-t border-border pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
                  Like what you see?
                </p>
                <p className="font-display text-2xl lg:text-3xl text-bone">
                  Let's build something with the same care.
                </p>
              </div>
              <Magnetic strength={0.4}>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-lime text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors whitespace-nowrap"
                >
                  Start a conversation
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Magnetic>
            </div>

            {/* Next project */}
            <NextProjectLink next={nextProject} />
          </div>
        </div>
      </section>
    </>
  );
}
