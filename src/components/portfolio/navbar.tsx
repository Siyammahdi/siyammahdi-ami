"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/data/portfolio";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const updateTime = () => {
      const t = new Date().toLocaleTimeString("en-US", {
        timeZone: PROFILE.timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setTime(t);
    };
    updateTime();
    const t = setInterval(updateTime, 1000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(t);
    };
  }, []);

  useGSAP(
    () => {
      gsap.from(".nav-line-item", {
        y: -20,
        opacity: 0,
        stagger: 0.07,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.6,
      });
    },
    { scope: navRef }
  );

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-xl bg-ink/70 border-b border-border/60"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="nav-line-item group flex items-center gap-3"
            aria-label="Home"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald text-emerald font-mono text-xs font-bold">
              {PROFILE.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-sm text-bone">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {PROFILE.role}
              </span>
            </span>
          </Link>

          {/* Desktop nav — no magnetic effect, items stay in place */}
          <nav className="hidden lg:flex items-center gap-1 nav-line-item">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative px-4 py-2 flex items-center gap-2 text-sm transition-colors ${
                    active
                      ? "text-emerald"
                      : "text-muted-foreground hover:text-bone"
                  }`}
                >
                  <span className="font-mono text-[10px] text-emerald/70">
                    {link.num}
                  </span>
                  <span className="hover-reveal">{link.label}</span>
                  {active && (
                    <span className="absolute -bottom-0.5 left-4 right-4 h-px bg-emerald" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-4">
            <div className="nav-line-item hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-pulse" />
              <span>{time} IST</span>
            </div>

            {/* Not Available badge — expands on hover to show CTA */}
            <div className="nav-line-item hidden md:block group relative">
              <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm overflow-hidden transition-all duration-500 group-hover:border-amber/60 group-hover:pr-3">
                <span className="h-1.5 w-1.5 rounded-full bg-amber flex-shrink-0" />
                <span className="text-muted-foreground whitespace-nowrap transition-all duration-500 group-hover:opacity-0 group-hover:translate-x-[-100%] absolute group-hover:static">
                  Not available
                </span>
                <span className="hidden group-hover:flex items-center gap-2 whitespace-nowrap">
                  <span className="text-bone">but open for discussion</span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 rounded-full bg-emerald text-ink px-3 py-0.5 text-xs font-medium hover:bg-bone transition-colors"
                  >
                    Let's talk
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </span>
              </div>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="nav-line-item lg:hidden p-2 -mr-2"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-ink/95 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-full max-w-sm border-l border-border bg-card p-8 transition-transform duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Menu
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 py-4 border-b border-border"
                >
                  <span className="font-mono text-[10px] text-emerald/70">
                    {link.num}
                  </span>
                  <span
                    className={`font-display text-3xl transition-colors ${
                      active
                        ? "text-emerald"
                        : "text-bone group-hover:text-emerald"
                    }`}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="mt-10 font-mono text-[11px] uppercase tracking-widest text-muted-foreground space-y-1">
            <p>{PROFILE.location}</p>
            <p className="text-emerald">{PROFILE.email}</p>
          </div>
        </div>
      </div>
    </>
  );
}
