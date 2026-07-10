"use client";

import { Mail, Github, Linkedin, Twitter, ArrowUpRight, MapPin, Clock, Calendar } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  "X / Twitter": Twitter,
  "Read.cv": ArrowUpRight,
};

export default function ContactChannels() {
  return (
    <div className="space-y-3">
      {/* Email card */}
      <Magnetic strength={0.2}>
        <a
          href={`mailto:${PROFILE.email}`}
          className="group flex items-center gap-4 rounded-2xl border border-border p-5 hover:border-emerald/60 hover:bg-card/60 transition-colors"
        >
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald/10 border border-emerald/20 text-emerald flex-shrink-0">
            <Mail className="h-5 w-5" />
          </span>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
              Email
            </div>
            <div className="text-lg text-bone group-hover:text-emerald transition-colors break-all">
              {PROFILE.email}
            </div>
          </div>
          <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-muted-foreground group-hover:text-emerald group-hover:rotate-45 transition-all duration-500" />
        </a>
      </Magnetic>

      {/* Social cards */}
      {PROFILE.social.map((s) => {
        const Icon = SOCIAL_ICONS[s.label];
        return (
          <Magnetic key={s.label} strength={0.2}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border p-5 hover:border-emerald/60 hover:bg-card/60 transition-colors"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-card border border-border text-muted-foreground group-hover:text-emerald group-hover:border-emerald/30 transition-colors flex-shrink-0">
                {Icon && <Icon className="h-5 w-5" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-1">
                  {s.label}
                </div>
                <div className="text-lg text-bone group-hover:text-emerald transition-colors">
                  {s.handle}
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-muted-foreground group-hover:text-emerald group-hover:rotate-45 transition-all duration-500" />
            </a>
          </Magnetic>
        );
      })}

      {/* Availability block with icons */}
      <div className="rounded-2xl border border-dashed border-border p-6 mt-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-2 w-2 rounded-full bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-amber">
            Not available — but open for discussion
          </span>
        </div>
        <p className="text-bone text-sm leading-relaxed">
          Considering senior full-stack roles, founding-engineer positions, and
          a small number of contract engagements for Q3 2026.
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-emerald" />
            {PROFILE.location}
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-emerald" />
            IST (UTC+5:30)
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-emerald" />
            Q3 2026 onward
          </div>
        </div>
      </div>
    </div>
  );
}
