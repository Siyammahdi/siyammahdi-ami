"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Mail, Github, Linkedin, Twitter, Facebook } from "lucide-react";
import { PROFILE, NAV_LINKS } from "@/lib/data/portfolio";
import Magnetic from "./magnetic";
import AnimatedHeading from "./animated-heading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "X / Twitter": Twitter,
  Facebook: Facebook,
};

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        timeZone: PROFILE.timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
      });
      setTime(t);
    };
    updateTime();
    const t = setInterval(updateTime, 1000);
    return () => clearInterval(t);
  }, []);

  useGSAP(
    () => {
      gsap.from(".footer-word", {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.04,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".footer-headline",
          start: "top 90%",
        },
      });

      gsap.from(".footer-col", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".footer-grid",
          start: "top 85%",
        },
      });
    },
    { scope: rootRef }
  );

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      ref={rootRef}
      className="relative border-t border-border overflow-hidden"
    >
      {/* Giant background wordmark */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-center overflow-hidden">
        <span className="font-display text-[28vw] leading-[0.8] text-bone/[0.03] select-none whitespace-nowrap">
          {PROFILE.lastName}
        </span>
      </div>

      <div className="relative mx-auto max-w-[1600px] w-full px-6 lg:px-10 pt-20 lg:pt-32 pb-10">
        {/* Top: Big CTA headline */}
        <div className="footer-headline mb-20 lg:mb-28">
          <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
            [ Let's connect ]
          </span>
          <AnimatedHeading
            as="h2"
            className="mt-4 font-sans-display text-5xl md:text-7xl lg:text-9xl leading-[0.9] tracking-[-0.04em] text-bone font-semibold"
          >
            <span className="split-line">
              <span className="footer-word inline-block">Let's build</span>
            </span>
            <span className="split-line">
              <span className="footer-word inline-block italic font-display font-normal text-emerald">
                something
              </span>
            </span>
            <span className="split-line">
              <span className="footer-word inline-block">worth shipping.</span>
            </span>
          </AnimatedHeading>
        </div>

        {/* Middle: 4-column grid */}
        <div className="footer-grid grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-20">
          {/* Brand */}
          <div className="footer-col">
            <Link href="/" className="group flex items-center gap-3 mb-4">
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald text-emerald font-mono text-xs font-bold">
                {PROFILE.initials}
                <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
              </span>
            </Link>
            <h3 className="font-display text-xl text-bone mb-2">
              {PROFILE.name}
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
              {PROFILE.role}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {PROFILE.location} · {time} IST
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-baseline gap-2 text-bone hover:text-emerald transition-colors"
                  >
                    <span className="font-mono text-[10px] text-emerald/60">
                      {link.num}
                    </span>
                    <span className="hover-reveal">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="footer-col">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-5">
              Elsewhere
            </h4>
            <ul className="space-y-3">
              {PROFILE.social.map((s) => {
                const Icon = SOCIAL_ICONS[s.label];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2 text-bone hover:text-emerald transition-colors"
                    >
                      {Icon && <Icon className="h-4 w-4 text-muted-foreground group-hover:text-emerald transition-colors" />}
                      <span className="hover-reveal">{s.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact CTA */}
          <div className="footer-col">
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-5">
              Get in touch
            </h4>
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-2 rounded-2xl border border-border p-4 hover:border-emerald/60 hover:bg-card/40 transition-colors mb-4"
              >
                <Mail className="h-5 w-5 text-emerald" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Email
                  </div>
                  <div className="text-sm text-bone group-hover:text-emerald transition-colors break-all">
                    {PROFILE.email}
                  </div>
                </div>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-5 pr-2 py-2 text-sm font-medium hover:bg-bone transition-colors w-full justify-between"
              >
                Start a project
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 section-line mb-6" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-emerald text-emerald text-[10px] font-bold">
              {PROFILE.initials}
            </span>
            © 2026 {PROFILE.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              v3.0 — Ed. Emerald
            </span>
            <Magnetic strength={0.3}>
              <button
                onClick={scrollTop}
                className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-muted-foreground hover:border-emerald/60 hover:text-emerald transition-colors"
              >
                <ArrowUp className="h-3 w-3 group-hover:-translate-y-0.5 transition-transform" />
                <span className="font-mono uppercase tracking-widest">Top</span>
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
