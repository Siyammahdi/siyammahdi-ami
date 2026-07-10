import type { Metadata } from "next";
import { PROFILE } from "@/lib/data/portfolio";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import ContactForm from "@/components/portfolio/sections/contact-form";
import ContactChannels from "@/components/portfolio/sections/contact-channels";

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
              <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
                [ 03 ] Contact
              </span>
              <AnimatedHeading
                as="h1"
                onMount
                className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-9xl leading-[0.92] tracking-[-0.04em] text-bone font-semibold"
              >
                <span className="split-line">
                  <span className="word inline-block">Let's build</span>
                </span>
                <span className="split-line">
                  <span className="word inline-block italic font-display font-normal text-emerald">
                    something
                  </span>
                </span>
                <span className="split-line">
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
          <div className="lg:col-span-5">
            <ContactChannels />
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
