import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { ABOUT, PROFILE } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import SectionHeader from "@/components/portfolio/section-header";
import ServicesGrid from "@/components/portfolio/sections/services-grid";
import ExperienceTimeline from "@/components/portfolio/sections/experience-timeline";
import StackGrid from "@/components/portfolio/sections/stack-grid";
import RevealImage from "@/components/portfolio/reveal-image";
import Magnetic from "@/components/portfolio/magnetic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aarav Mehta — a full-stack engineer who treats the interface as a first-class engineering surface. Seven years of shipping design-led web products.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-pad px-6 lg:px-10 pt-36 lg:pt-44">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
                [ 01 ] About
              </span>
              <AnimatedHeading
                as="h1"
                onMount
                className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold"
              >
                <span className="split-line">
                  <span className="word inline-block">An engineer</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block">who treats the</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    interface
                  </span>{" "}
                  <span className="word inline-block">as a craft.</span>
                </span>
              </AnimatedHeading>
            </div>

            <div className="lg:col-span-4 lg:pt-3">
              <div className="space-y-5 max-w-md">
                <p className="text-bone text-lg leading-relaxed">
                  {ABOUT.intro}
                </p>
                <div className="pt-4">
                  <Magnetic strength={0.4}>
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
                    >
                      Work with me
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>

          {/* Quick facts */}
          <div className="mt-20 lg:mt-28 grid grid-cols-2 md:grid-cols-4 gap-px bg-border border-y border-border">
            {[
              { k: "Based in", v: PROFILE.location },
              {
                k: "Experience",
                v: `${PROFILE.stats[0].value}${PROFILE.stats[0].suffix} years`,
              },
              { k: "Availability", v: "Q3 2026" },
              { k: "Email", v: PROFILE.email },
            ].map((fact) => (
              <div key={fact.k} className="bg-ink p-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
                  {fact.k}
                </div>
                <div className="font-display text-base text-bone break-words">
                  {fact.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Long bio */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full">
          <SectionHeader
            num="01.1"
            eyebrow="The long version"
            heading={
              <>
                <span className="split-line">
                  <span className="word inline-block">Where I've</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    been
                  </span>{" "}
                  <span className="word inline-block">— and why.</span>
                </span>
              </>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-8 lg:col-start-3 space-y-6">
              {ABOUT.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-bone/90 text-lg lg:text-xl leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {/* Workspace image */}
              <div className="pt-6">
                <RevealImage
                  src="/images/misc/workspace-2.jpg"
                  alt="Aarav's workspace — where the engineering happens"
                  width={1200}
                  height={700}
                  direction="up"
                  className="aspect-[16/9] w-full rounded-2xl border border-border"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  The desk — Bengaluru, 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full">
          <SectionHeader
            num="01.2"
            eyebrow="Operating principles"
            heading={
              <>
                <span className="split-line">
                  <span className="word inline-block">Three things</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block">I won't</span>{" "}
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    compromise on.
                  </span>
                </span>
              </>
            }
            intro={
              <>
                These aren't slogans — they're the operating principles I bring
                to every project, every team, every PR.
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
            {ABOUT.philosophy.map((p) => (
              <div
                key={p.num}
                className="bg-ink p-8 lg:p-10 hover:bg-card transition-colors duration-500"
              >
                <span className="font-display text-7xl text-emerald/20 leading-none block mb-6">
                  {p.num}
                </span>
                <h3 className="font-display text-2xl lg:text-3xl text-bone mb-4">
                  {p.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full">
          <SectionHeader
            num="01.3"
            eyebrow="Tools of the trade"
            heading={
              <>
                <span className="split-line">
                  <span className="word inline-block">The stack I</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    reach for.
                  </span>
                </span>
              </>
            }
          />
          <StackGrid />
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full">
          <SectionHeader
            num="01.4"
            eyebrow="Where I've worked"
            heading={
              <>
                <span className="split-line">
                  <span className="word inline-block">Seven years,</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    four teams,
                  </span>
                </span>
                <span className="split-line">
                  <span className="word inline-block">one obsession.</span>
                </span>
              </>
            }
          />
          <ExperienceTimeline />
        </div>
      </section>

      {/* Services */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full">
          <SectionHeader
            num="01.5"
            eyebrow="How I can help"
            heading={
              <>
                <span className="split-line">
                  <span className="word inline-block">Four ways</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block">to</span>{" "}
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    work together.
                  </span>
                </span>
              </>
            }
            intro={
              <>
                From a single shippable feature to a full design system —
                scoped, delivered, and documented.
              </>
            }
          />
          <ServicesGrid />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 border-t border-border">
        <div className="mx-auto max-w-[1600px] w-full text-center">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground flex items-center justify-center gap-2 mb-6">
            <ArrowDown className="h-3 w-4" />
            Next
          </span>
          <AnimatedHeading
            as="h2"
            className="font-sans-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.04em] text-bone font-semibold"
          >
            <span className="split-line">
              <span className="word inline-block">See the</span>{" "}
              <Link href="/work" className="word inline-block italic font-display font-normal text-emerald hover:underline">
                work
              </Link>
              <span className="word inline-block">.</span>
            </span>
          </AnimatedHeading>
        </div>
      </section>
    </>
  );
}
