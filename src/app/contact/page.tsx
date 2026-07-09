import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import ContactForm from "@/components/portfolio/sections/contact-form";
import Magnetic from "@/components/portfolio/magnetic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Aarav Mehta — available for senior full-stack roles, founding-engineer positions, and selected contract work in Q3 2026.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-pad px-6 lg:px-10 pt-36 lg:pt-44 pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1600px] w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                [ 03 ] Contact
              </span>
              <AnimatedHeading
                as="h1"
                onMount
                className="mt-4 font-display text-5xl md:text-7xl lg:text-9xl leading-[0.92] tracking-tight text-bone"
              >
                <span className="block overflow-hidden">
                  <span className="word inline-block">Let's build</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="word inline-block italic text-lime">
                    something
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="word inline-block">worth shipping.</span>
                </span>
              </AnimatedHeading>
            </div>

            <div className="lg:col-span-4">
              <p className="text-muted-foreground leading-relaxed max-w-md">
                {PROFILE.availability}. The fastest way to reach me is email —
                I reply within a day, usually much less.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="px-6 lg:px-10 pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column — channels */}
          <div className="lg:col-span-5 space-y-3">
            <Magnetic strength={0.2}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between rounded-2xl border border-border p-5 hover:border-lime/60 hover:bg-card/60 transition-colors"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                    Email
                  </div>
                  <div className="text-lg text-bone group-hover:text-lime transition-colors break-all">
                    {PROFILE.email}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 flex-shrink-0 ml-4 text-muted-foreground group-hover:text-lime group-hover:rotate-45 transition-all duration-500" />
              </a>
            </Magnetic>

            {PROFILE.social.map((s) => (
              <Magnetic key={s.label} strength={0.2}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-border p-5 hover:border-lime/60 hover:bg-card/60 transition-colors"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                      {s.label}
                    </div>
                    <div className="text-lg text-bone group-hover:text-lime transition-colors">
                      {s.handle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 flex-shrink-0 ml-4 text-muted-foreground group-hover:text-lime group-hover:rotate-45 transition-all duration-500" />
                </a>
              </Magnetic>
            ))}

            {/* Availability block */}
            <div className="rounded-2xl border border-dashed border-border p-6 mt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
                  Currently available
                </span>
              </div>
              <p className="text-bone text-sm leading-relaxed">
                Considering senior full-stack roles, founding-engineer
                positions, and a small number of contract engagements.
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                {PROFILE.location} · IST (UTC+5:30)
              </p>
            </div>
          </div>

          {/* Right column — form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
