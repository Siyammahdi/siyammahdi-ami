export const PROFILE = {
  name: "Aarav Mehta",
  role: "Full-Stack Engineer",
  tagline:
    "I design and engineer design-led web products — fast interfaces, resilient APIs, and the motion in between.",
  location: "Bengaluru, IN",
  availability: "Open to senior roles & contract work, Q3 2026",
  email: "hello@aaravmehta.dev",
  social: [
    { label: "GitHub", href: "https://github.com", handle: "@aaravmehta" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "/in/aaravmehta" },
    { label: "X / Twitter", href: "https://x.com", handle: "@aaravbuilds" },
    { label: "Read.cv", href: "https://read.cv", handle: "/aaravmehta" },
  ],
  stats: [
    { label: "Years shipping", value: 7, suffix: "+" },
    { label: "Products launched", value: 32, suffix: "" },
    { label: "Open-source stars", value: 4800, suffix: "+" },
    { label: "Avg. Lighthouse", value: 98, suffix: "" },
  ],
};

export const ABOUT = {
  paragraphs: [
    "I'm a full-stack engineer who treats the interface as a first-class engineering surface. For seven years I've been building products where the seams between design, motion, and backend logic are deliberately invisible — the kind of software that feels obvious to use and considered to build.",
    "My day-to-day is TypeScript, Next.js, and a healthy obsession with the rendering pipeline. I write servers when the product needs them, design systems when teams need them, and motion when an interface needs to feel alive. I care about accessibility, perceived performance, and the small details that turn a working app into a memorable one.",
    "Outside of the editor I write about web performance, mentor two early-career engineers, and run a small newsletter on interface engineering. I'm happiest on small, senior teams where taste and ownership are expected.",
  ],
  stack: [
    "TypeScript",
    "React 19",
    "Next.js 16",
    "Node.js",
    "GSAP",
    "Tailwind CSS",
    "Prisma",
    "PostgreSQL",
    "Redis",
    "tRPC",
    "Vercel",
    "Figma",
  ],
  services: [
    {
      title: "Product Engineering",
      desc: "End-to-end feature work — schema to scroll animation. I take ambiguous specs and ship cohesive, well-tested slices.",
    },
    {
      title: "Design Systems",
      desc: "Token-driven systems in Tailwind + Radix that scale across teams without bleeding personality out of the product.",
    },
    {
      title: "Motion & Interaction",
      desc: "GSAP / Framer Motion work that respects reduced-motion, performance budgets, and the underlying product story.",
    },
    {
      title: "Performance Audits",
      desc: "Lighthouse, RUM, and flamegraph-driven audits translated into a prioritised, shipped roadmap — not a 40-page deck.",
    },
  ],
};

export const PROJECTS = [
  {
    id: "p1",
    index: "01",
    name: "Halcyon Analytics",
    category: "SaaS Platform",
    year: "2025",
    role: "Lead Engineer",
    description:
      "A real-time analytics platform processing 2.4B events/day with sub-100ms dashboard renders. Built the streaming pipeline, the design system, and the entire Next.js front-end.",
    tags: ["Next.js", "tRPC", "ClickHouse", "GSAP", "Redis Streams"],
    accent: "#d4ff3f",
    metrics: [
      { k: "Events / day", v: "2.4B" },
      { k: "p95 dashboard", v: "94ms" },
      { k: "Conversion lift", v: "+18%" },
    ],
  },
  {
    id: "p2",
    index: "02",
    name: "Atlas Commerce",
    category: "Headless E-commerce",
    year: "2024",
    role: "Full-stack & Motion",
    description:
      "A headless storefront for a luxury apparel brand. Edge-rendered catalog, custom checkout, and editorial motion system that lifted time-on-site by 41%.",
    tags: ["Next.js", "Shopify", "Sanity", "GSAP", "Edge Runtime"],
    accent: "#e8945a",
    metrics: [
      { k: "Time on site", v: "+41%" },
      { k: "Bounce", v: "-23%" },
      { k: "AOV", v: "+12%" },
    ],
  },
  {
    id: "p3",
    index: "03",
    name: "Verse Studio",
    category: "Creative Tool",
    year: "2024",
    role: "Founding Engineer",
    description:
      "A browser-based motion design tool with a real-time collaborative canvas. Built the CRDT sync layer and the WebGL preview renderer.",
    tags: ["React", "WebGL", "Yjs", "Rust/WASM", "Bun"],
    accent: "#d4ff3f",
    metrics: [
      { k: "Active studios", v: "1.2k" },
      { k: "Frames rendered", v: "8M+" },
      { k: "Round-trip sync", v: "<40ms" },
    ],
  },
  {
    id: "p4",
    index: "04",
    name: "Loom OS",
    category: "Internal Platform",
    year: "2023",
    role: "Tech Lead",
    description:
      "An internal developer platform unifying deployments, observability, and feature flags across 14 product teams. Cut average deploy time from 22 to 4 minutes.",
    tags: ["TypeScript", "Kubernetes", "OpenTelemetry", "Go", "Postgres"],
    accent: "#e8945a",
    metrics: [
      { k: "Deploy time", v: "-82%" },
      { k: "Teams onboarded", v: "14" },
      { k: "Incidents / mo", v: "-37%" },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: "2023 — Present",
    role: "Founding Engineer",
    company: "Verse Studio",
    summary:
      "Building a collaborative motion design tool from zero. Own the rendering pipeline, sync layer, and the React front-end. Shaped the engineering culture, hiring, and product strategy.",
    highlights: [
      "Designed a CRDT-based real-time canvas syncing at <40ms",
      "Grew the codebase from 0 to 180k TypeScript LOC with 94% test coverage",
      "Hired and onboarded 4 engineers across 3 timezones",
    ],
  },
  {
    period: "2021 — 2023",
    role: "Senior Full-Stack Engineer",
    company: "Halcyon",
    summary:
      "Lead engineer on the analytics product. Owned the design system, the streaming pipeline, and the customer-facing dashboard.",
    highlights: [
      "Scaled event ingestion from 80M to 2.4B events/day",
      "Cut dashboard p95 from 1.2s to 94ms via edge caching + streaming SSR",
      "Wrote the internal GSAP motion toolkit used by 3 product teams",
    ],
  },
  {
    period: "2019 — 2021",
    role: "Full-Stack Engineer",
    company: "Northwind Labs",
    summary:
      "Built internal tooling and customer-facing dashboards for a B2B logistics product. First engineer on the design-systems initiative.",
    highlights: [
      "Shipped the component library adopted by 6 product teams",
      "Reduced bundle size by 38% through code-splitting and route-level chunks",
      "Mentored 2 junior engineers into mid-level roles",
    ],
  },
  {
    period: "2018 — 2019",
    role: "Software Engineer",
    company: "Crayon Interactive",
    summary:
      "Agency engineer shipping marketing sites and small product MVPs for early-stage clients. Where I fell in love with interface motion.",
    highlights: [
      "Delivered 22 client projects with a 100% on-time rate",
      "Introduced the team to GSAP and ScrollTrigger",
    ],
  },
];

export const NAV_LINKS = [
  { label: "Index", href: "#hero", num: "00" },
  { label: "About", href: "#about", num: "01" },
  { label: "Work", href: "#work", num: "02" },
  { label: "Experience", href: "#experience", num: "03" },
  { label: "Contact", href: "#contact", num: "04" },
];
