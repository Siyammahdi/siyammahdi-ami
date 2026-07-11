"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT } from "@/lib/data/portfolio";
import TechIcon from "../tech-icon";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HORIZONTAL_ITEMS = [
  {
    num: "01",
    title: "Full-Stack Applications",
    desc: "Building scalable web applications from frontend to backend with clean architecture, secure APIs, and modern databases.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    num: "02",
    title: "Interactive Experiences",
    desc: "Creating premium websites with smooth animations, thoughtful interactions, and immersive scrolling experiences.",
    tags: ["GSAP", "Webflow", "Lenis", "Framer Motion"],
  },
  {
    num: "03",
    title: "Modern Frontend",
    desc: "Developing fast, responsive interfaces with reusable components, accessibility, and performance in mind.",
    tags: ["React", "TypeScript", "Tailwind", "shadcn/ui"],
  },
  {
    num: "04",
    title: "Backend & APIs",
    desc: "Designing scalable backend services, authentication flows, and database structures that power real-world applications.",
    tags: ["Express", "Prisma", "Supabase", "REST API"],
  },
  {
    num: "05",
    title: "Optimization",
    desc: "Improving performance, SEO, accessibility, and Core Web Vitals to deliver polished, production-ready experiences.",
    tags: ["SEO", "Core Web Vitals", "Performance", "Deployment"],
  },
];

export default function HorizontalScroll() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Headline reveal
      gsap.from(".hscroll-headline .word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".hscroll-headline",
          start: "top 85%",
        },
      });

      // Horizontal scroll on desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        if (!track) return;

        // Calculate the full distance the track needs to travel
        const totalWidth = track.scrollWidth;
        const distance = Math.max(0, totalWidth - window.innerWidth);

        // Add generous extra scroll distance so all cards are fully visible
        // before the pin releases. This prevents the "scrolling down before
        // finishing" issue.
        const scrollDistance = distance + window.innerWidth;

        const hScroll = gsap.to(track, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${scrollDistance}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const el = document.querySelector(".hscroll-progress");
              if (el) {
                el.textContent = String(
                  Math.floor(self.progress * 100)
                ).padStart(2, "0");
              }
            },
          },
        });

        return () => {
          hScroll.kill();
        };
      });
    },
    { scope: rootRef }
  );

  return (
    <section
      ref={rootRef}
      className="relative lg:h-screen lg:overflow-hidden px-6 lg:px-10 py-24 lg:py-0 flex flex-col justify-center border-t border-border"
    >
      <div className="mx-auto max-w-[1600px] w-full">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-16">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
              [ 03 ] Capabilities
            </span>
            <h2 className="hscroll-headline mt-4 font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold">
              <span className="split-line">
                <span className="word inline-block">What I</span>{" "}
                <span className="word inline-block italic font-display font-normal text-emerald">
                  bring
                </span>
              </span>
              <span className="split-line">
                <span className="word inline-block">to the table.</span>
              </span>
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Scroll →
            </span>
            <span className="font-mono text-2xl text-emerald tabular-nums">
              <span className="hscroll-progress">00</span>
              <span className="text-muted-foreground text-base">/100</span>
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal track */}
      <div className="lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 lg:w-max"
        >
          {HORIZONTAL_ITEMS.map((item) => (
            <article
              key={item.num}
              className="group relative flex-shrink-0 w-full lg:w-[480px] border border-border bg-card p-8 lg:p-10 hover:border-emerald/40 transition-colors duration-500 flex flex-col"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="font-display text-7xl text-emerald/20 leading-none group-hover:text-emerald/40 transition-colors duration-500">
                  {item.num}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Capability
                </span>
              </div>
              <h3 className="font-sans-display text-3xl lg:text-4xl text-bone mb-4 group-hover:text-emerald transition-colors duration-500 font-semibold tracking-[-0.03em]">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
                {item.desc}
              </p>
              <div className="flex flex-wrap gap-2 pt-6 border-t border-border">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground group-hover:border-bone/30 transition-colors"
                  >
                    <TechIcon name={t} className="h-3.5 w-3.5" />
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}

          {/* End card */}
          <article className="group relative flex-shrink-0 w-full lg:w-[400px] border border-dashed border-border bg-ink/40 flex flex-col items-center justify-center p-10 text-center">
            <span className="font-display text-6xl text-emerald italic mb-4">→</span>
            <h3 className="font-display text-3xl text-bone mb-3">
              Let's talk
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
              If these capabilities match what your team needs, I'd love to hear
              about the problem you're solving.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald text-ink px-5 py-2.5 text-sm font-medium hover:bg-bone transition-colors"
            >
              Start a conversation →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
