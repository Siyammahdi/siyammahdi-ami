import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import RevealImage from "@/components/portfolio/reveal-image";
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
            <Link href="/work" className="hover:text-emerald transition-colors">
              Work
            </Link>
            <span>/</span>
            <span className="text-emerald">{project.index}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-9">
              <p className="font-mono text-[11px] uppercase tracking-widest text-amber mb-4">
                {project.category} · {project.year}
              </p>
              <AnimatedHeading
                as="h1"
                onMount
                className="font-sans-display text-5xl md:text-7xl lg:text-9xl leading-[0.92] tracking-[-0.04em] text-bone font-semibold"
              >
                <span className="split-line">
                  <span className="word inline-block">
                    {project.name.split(" ")[0]}
                  </span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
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

      {/* Hero image */}
      <section className="px-6 lg:px-10 mb-16 lg:mb-24">
        <div className="mx-auto max-w-[1600px] w-full">
          <RevealImage
            src={project.heroImage}
            alt={`${project.name} — main visual`}
            width={1600}
            height={900}
            direction="up"
            className="aspect-[16/9] w-full rounded-3xl border border-border"
            sizes="(max-width: 1024px) 100vw, 100vw"
            priority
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
              <h2 className="font-mono text-[11px] uppercase tracking-widest text-emerald mb-4">
                Overview
              </h2>
              <p className="font-display text-2xl md:text-3xl lg:text-4xl text-bone leading-snug">
                {project.description}
              </p>
            </div>

            {/* Challenge / Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="border border-border rounded-2xl p-8 bg-card/40">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber/20 text-amber font-mono text-xs">
                    !
                  </span>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber">
                    Challenge
                  </h3>
                </div>
                <p className="text-bone/85 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              <div className="border border-border rounded-2xl p-8 bg-card/40">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald/20 text-emerald font-mono text-xs">
                    →
                  </span>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-emerald">
                    Solution
                  </h3>
                </div>
                <p className="text-bone/85 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Gallery — 3 images with creative layout */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-emerald mb-6">
                Process & Screens
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* First image — larger */}
                <div className="md:row-span-2">
                  <RevealImage
                    src={project.galleryImages[0].src}
                    alt={project.galleryImages[0].caption}
                    width={800}
                    height={1000}
                    direction="up"
                    className="aspect-[4/5] w-full rounded-2xl border border-border"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {project.galleryImages[0].caption}
                  </p>
                </div>
                {/* Second image */}
                <div>
                  <RevealImage
                    src={project.galleryImages[1].src}
                    alt={project.galleryImages[1].caption}
                    width={800}
                    height={500}
                    direction="left"
                    delay={0.1}
                    className="aspect-[16/10] w-full rounded-2xl border border-border"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {project.galleryImages[1].caption}
                  </p>
                </div>
                {/* Third image */}
                <div>
                  <RevealImage
                    src={project.galleryImages[2].src}
                    alt={project.galleryImages[2].caption}
                    width={800}
                    height={500}
                    direction="right"
                    delay={0.2}
                    className="aspect-[16/10] w-full rounded-2xl border border-border"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {project.galleryImages[2].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Impact */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-widest text-emerald mb-6">
                Impact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border border border-border rounded-2xl overflow-hidden">
                {project.impact.map((item, i) => (
                  <div
                    key={i}
                    className="bg-ink p-6 lg:p-8 flex items-start gap-4"
                  >
                    <span className="font-display text-3xl text-emerald/30 leading-none">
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
                    <div className="font-display text-4xl lg:text-6xl text-emerald tabular-nums">
                      {m.v}
                    </div>
                    <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      {m.k}
                    </div>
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
                  className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors whitespace-nowrap"
                >
                  Start a conversation
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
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
