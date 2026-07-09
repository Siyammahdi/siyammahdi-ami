"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { PROFILE } from "@/lib/data/portfolio";
import Magnetic from "../magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactForm() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "Product engineering",
    message: "",
  });

  useGSAP(
    () => {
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
    <form
      ref={rootRef}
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
                  ? "border-emerald bg-emerald text-ink"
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
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="A few sentences on scope, timeline, and what success looks like…"
          className="w-full resize-none rounded-2xl bg-ink/60 border border-border px-5 py-4 text-bone placeholder:text-muted-foreground/60 focus:outline-none focus:border-emerald/60 transition-colors"
        />
      </div>

      <div className="contact-field flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          Avg. reply &lt; 24h · {PROFILE.email}
        </span>
        <Magnetic strength={0.4}>
          <button
            type="submit"
            disabled={sent}
            className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors disabled:opacity-80"
          >
            {sent ? (
              <>
                Message sent
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald">
                  <Check className="h-4 w-4" />
                </span>
              </>
            ) : (
              <>
                Send message
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </>
            )}
          </button>
        </Magnetic>
      </div>
    </form>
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
        className="w-full rounded-2xl bg-ink/60 border border-border px-5 py-3.5 text-bone placeholder:text-muted-foreground/60 focus:outline-none focus:border-emerald/60 transition-colors"
      />
    </div>
  );
}
