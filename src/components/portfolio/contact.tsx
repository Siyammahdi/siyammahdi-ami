"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "Product engineering",
    message: "",
  });

  useGSAP(
    () => {
      gsap.from(".contact-headline .word", {
        yPercent: 110,
        duration: 1,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".contact-headline",
          start: "top 85%",
        },
      });

      gsap.to(".contact-glow", {
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(".contact-channel", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-channels",
          start: "top 85%",
        },
      });

      gsap.from(".contact-field", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 85%",
        },
      });
    },
    { scope: rootRef }
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    // Simulated submit — in a real app this would post to an API route.
    setTimeout(() => {
      setSent(false);
      setForm({
        name: "",
        email: "",
        project: "Product engineering",
        message: "",
      });
    }, 3500);
  };

  return (
    <section
      ref={rootRef}
      id="contact"
      className="relative py-28 lg:py-40 px-6 lg:px-10 overflow-hidden"
    >
      <div className="contact-glow pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-lime/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1600px] w-full">
        <span className="font-mono text-[11px] uppercase tracking-widest text-lime">
          [ 04 ] Contact
        </span>
        <h2 className="contact-headline mt-4 font-display text-5xl md:text-7xl lg:text-9xl leading-[0.92] tracking-tight text-bone mb-16 lg:mb-24">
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
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column — channels */}
          <div className="lg:col-span-5">
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              I'm currently considering senior full-stack roles, founding-engineer
              positions, and a small number of contract engagements for Q3 2026.
              The fastest way to reach me is email — I reply within a day.
            </p>

            <div className="contact-channels space-y-3">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-channel group flex items-center justify-between rounded-2xl border border-border p-5 hover:border-lime/60 hover:bg-card/60 transition-colors"
                >
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                      Email
                    </div>
                    <div className="text-lg text-bone group-hover:text-lime transition-colors">
                      {PROFILE.email}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-lime group-hover:rotate-45 transition-all duration-500" />
                </a>
              </Magnetic>

              {PROFILE.social.map((s) => (
                <Magnetic key={s.label} strength={0.2}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel group flex items-center justify-between rounded-2xl border border-border p-5 hover:border-lime/60 hover:bg-card/60 transition-colors"
                  >
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                        {s.label}
                      </div>
                      <div className="text-lg text-bone group-hover:text-lime transition-colors">
                        {s.handle}
                      </div>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-lime group-hover:rotate-45 transition-all duration-500" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          {/* Right column — form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="contact-form relative rounded-3xl border border-border bg-card/60 backdrop-blur-xl p-6 lg:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Field
                  label="Your name"
                  required
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Jane Designer"
                />
                <Field
                  label="Email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="jane@studio.com"
                />
              </div>

              <div className="contact-field mb-6">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
                  What do you need?
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Product engineering",
                    "Design system",
                    "Motion / interaction",
                    "Performance audit",
                    "Something else",
                  ].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, project: opt })}
                      className={`rounded-full px-4 py-2 text-sm border transition-colors ${
                        form.project === opt
                          ? "border-lime bg-lime text-ink"
                          : "border-border text-muted-foreground hover:text-bone hover:border-bone/30"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="contact-field mb-8">
                <label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
                  Tell me about the project
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="A few sentences on scope, timeline, and what success looks like…"
                  className="w-full resize-none rounded-2xl bg-ink/60 border border-border px-5 py-4 text-bone placeholder:text-muted-foreground/60 focus:outline-none focus:border-lime/60 transition-colors"
                />
              </div>

              <div className="contact-field flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  Avg. reply &lt; 24h
                </span>
                <Magnetic strength={0.4}>
                  <button
                    type="submit"
                    disabled={sent}
                    className="group inline-flex items-center gap-3 rounded-full bg-lime text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors disabled:opacity-80"
                  >
                    {sent ? (
                      <>
                        Message sent
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime">
                          <Check className="h-4 w-4" />
                        </span>
                      </>
                    ) : (
                      <>
                        Send message
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-lime group-hover:rotate-45 transition-transform duration-500">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="contact-field">
      <label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl bg-ink/60 border border-border px-5 py-3.5 text-bone placeholder:text-muted-foreground/60 focus:outline-none focus:border-lime/60 transition-colors"
      />
    </div>
  );
}
