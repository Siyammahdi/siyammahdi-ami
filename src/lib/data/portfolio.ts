export const PROFILE = {
  name: "Aarav Mehta",
  firstName: "Aarav",
  lastName: "Mehta",
  initials: "AM",
  role: "Full-Stack Engineer",
  subRole: "Interface Engineer · Motion Systems",
  tagline: "I build fast, considered software — end to end.",
  longTagline:
    "Seven years designing and engineering web products where the seams between design, motion, and backend logic are deliberately invisible.",
  location: "Bengaluru, IN",
  timezone: "Asia/Kolkata",
  availability: "Open to senior roles & contract work — Q3 2026",
  email: "hello@aaravmehta.dev",
  phone: "+91 90000 12345",
  resumeUrl: "#",
  social: [
    { label: "GitHub", href: "https://github.com", handle: "@aaravmehta" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "/in/aaravmehta",
    },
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

export const NAV_LINKS = [
  { label: "Index", href: "/", num: "00" },
  { label: "About", href: "/about", num: "01" },
  { label: "Work", href: "/work", num: "02" },
  { label: "Contact", href: "/contact", num: "03" },
];

export const ABOUT = {
  intro:
    "I'm a full-stack engineer who treats the interface as a first-class engineering surface. For seven years I've been building products where the seams between design, motion, and backend logic are deliberately invisible — the kind of software that feels obvious to use and considered to build.",
  paragraphs: [
    "My day-to-day is TypeScript, Next.js, and a healthy obsession with the rendering pipeline. I write servers when the product needs them, design systems when teams need them, and motion when an interface needs to feel alive. I care about accessibility, perceived performance, and the small details that turn a working app into a memorable one.",
    "Before going independent in 2023, I was a senior engineer at Halcyon, where I owned the analytics product end-to-end and grew event ingestion from 80M to 2.4B events per day. I learned that scale is a design problem before it's an infrastructure problem — and that the best engineering decisions usually make the product feel simpler, not more complex.",
    "Outside of the editor I write about web performance at perf.camera, mentor two early-career engineers, and run a small newsletter on interface engineering. I'm happiest on small, senior teams where taste and ownership are expected.",
  ],
  philosophy: [
    {
      num: "01",
      title: "Taste is engineering",
      body: "The difference between a forgettable product and a loved one is rarely a feature. It's the spacing, the easing curve, the 60ms you shaved off the interaction. I treat these as engineering decisions, not afterthoughts.",
    },
    {
      num: "02",
      title: "Performance is a feature",
      body: "I budget for it like one. Every project starts with a performance ceiling — Lighthouse targets, RUM thresholds, bundle limits — and we hold the line on them through every PR, not just at launch.",
    },
    {
      num: "03",
      title: "Ship with intent",
      body: "I prefer fewer, well-considered releases over noisy ones. A small slice that's actually finished — tested, accessible, animated, documented — beats a sprawling feature that's 80% everywhere.",
    },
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
      deliverables: ["Spec + architecture", "Shipped features", "Test coverage"],
    },
    {
      title: "Design Systems",
      desc: "Token-driven systems in Tailwind + Radix that scale across teams without bleeding personality out of the product.",
      deliverables: ["Token spec", "Component library", "Docs site"],
    },
    {
      title: "Motion & Interaction",
      desc: "GSAP / Framer Motion work that respects reduced-motion, performance budgets, and the underlying product story.",
      deliverables: ["Motion spec", "Reusable primitives", "Reduced-motion fallbacks"],
    },
    {
      title: "Performance Audits",
      desc: "Lighthouse, RUM, and flamegraph-driven audits translated into a prioritised, shipped roadmap — not a 40-page deck.",
      deliverables: ["Audit report", "Prioritised roadmap", "Shipped fixes"],
    },
  ],
};

export const PROJECTS = [
  {
    id: "halcyon",
    slug: "halcyon",
    index: "01",
    name: "Halcyon Analytics",
    category: "SaaS Platform",
    categoryGroup: "saas",
    year: "2025",
    role: "Lead Engineer",
    duration: "Jan 2024 — Present",
    client: "Halcyon (full-time)",
    githubUrl: "https://github.com",
    liveUrl: "https://halcyon.example.com",
    accent: "#d4ff3f",
    thumbnail: "/images/projects/halcyon-thumb.jpg",
    heroImage: "/images/projects/halcyon-1.jpg",
    galleryImages: [
      { src: "/images/projects/halcyon-1.jpg", caption: "Real-time dashboard at 94ms p95" },
      { src: "/images/projects/halcyon-2.jpg", caption: "Streaming ingestion architecture" },
      { src: "/images/misc/ui-design.jpg", caption: "Design system & component library" },
    ],
    summary:
      "A real-time analytics platform processing 2.4B events/day with sub-100ms dashboard renders.",
    description:
      "Halcyon is a real-time analytics platform built for product teams who need to ask any question of their data and get an answer in under 100ms. I led the engineering effort end-to-end — from the streaming ingestion pipeline to the design system powering the dashboards. The product now processes 2.4 billion events per day and renders customer dashboards at a p95 of 94ms.",
    challenge:
      "The existing pipeline was batch-oriented, expensive, and dashboards took 1.2s to render at p95. We needed to support a 30× increase in event volume while actually improving perceived performance.",
    solution:
      "I rebuilt the ingestion layer on Redis Streams + ClickHouse, introduced a streaming SSR layer on Vercel Edge that pre-fetches the user's most-likely dashboard, and wrote a custom GSAP toolkit for the chart transitions so the interface felt instantaneous even when data was still loading.",
    impact: [
      "Scaled event ingestion from 80M to 2.4B events/day (30×)",
      "Cut dashboard p95 from 1.2s to 94ms — a 92% reduction",
      "Helped convert trial users to paid at +18% via faster perceived performance",
      "Internal motion toolkit adopted by 3 product teams",
    ],
    tags: ["Next.js", "tRPC", "ClickHouse", "GSAP", "Redis Streams"],
    metrics: [
      { k: "Events / day", v: "2.4B" },
      { k: "p95 dashboard", v: "94ms" },
      { k: "Conversion lift", v: "+18%" },
    ],
    gallery: ["Streaming pipeline", "Edge-rendered dashboard", "Motion toolkit"],
  },
  {
    id: "atlas",
    slug: "atlas",
    index: "02",
    name: "Atlas Commerce",
    category: "Headless E-commerce",
    categoryGroup: "commerce",
    year: "2024",
    role: "Full-stack & Motion",
    duration: "Aug 2023 — Mar 2024",
    client: "Atlas Apparel (contract)",
    githubUrl: "https://github.com",
    liveUrl: "https://atlas.example.com",
    accent: "#e8945a",
    thumbnail: "/images/projects/atlas-thumb.jpg",
    heroImage: "/images/projects/atlas-1.jpg",
    galleryImages: [
      { src: "/images/projects/atlas-1.jpg", caption: "Edge-rendered storefront" },
      { src: "/images/projects/atlas-2.jpg", caption: "Editorial product page" },
      { src: "/images/projects/atlas-thumb.jpg", caption: "Mobile commerce experience" },
    ],
    summary:
      "A headless storefront for a luxury apparel brand. Edge-rendered, editorial motion, +41% time-on-site.",
    description:
      "Atlas is a headless commerce experience for a luxury apparel brand. The brief was to make a storefront that felt like a magazine — slow where it should be, instant where it counts. I built the entire front-end, designed the motion system, and integrated Shopify's Storefront API with a Sanity-backed editorial layer.",
    challenge:
      "The brand's existing Shopify theme loaded in 3.4s, bounced 47% of mobile visitors, and felt nothing like the editorial world the brand lived in. The marketing team also needed to ship editorial features without engineering involvement.",
    solution:
      "I rebuilt the storefront on Next.js with edge rendering, moved the catalog to Shopify's Storefront API, and introduced a Sanity-powered editorial layer so marketing could publish lookbooks independently. The motion system uses GSAP ScrollTrigger to choreograph product reveals, but defers to reduced-motion preferences.",
    impact: [
      "Cut mobile load from 3.4s to 0.9s (Lighthouse 98)",
      "Increased time-on-site by 41%",
      "Reduced bounce by 23%",
      "Lifted average order value by 12% through editorial merchandising",
    ],
    tags: ["Next.js", "Shopify", "Sanity", "GSAP", "Edge Runtime"],
    metrics: [
      { k: "Time on site", v: "+41%" },
      { k: "Bounce", v: "-23%" },
      { k: "AOV", v: "+12%" },
    ],
    gallery: ["Edge-rendered catalog", "Editorial motion system", "Sanity studio"],
  },
  {
    id: "verse",
    slug: "verse",
    index: "03",
    name: "Verse Studio",
    category: "Creative Tool",
    categoryGroup: "creative",
    year: "2024",
    role: "Founding Engineer",
    duration: "Mar 2024 — Present",
    client: "Verse Studio (founding)",
    githubUrl: "https://github.com",
    liveUrl: "https://verse.example.com",
    accent: "#d4ff3f",
    thumbnail: "/images/projects/verse-thumb.jpg",
    heroImage: "/images/projects/verse-thumb.jpg",
    galleryImages: [
      { src: "/images/projects/verse-thumb.jpg", caption: "Collaborative motion canvas" },
      { src: "/images/projects/verse-1.jpg", caption: "Timeline & keyframe editor" },
      { src: "/images/misc/ui-components.png", caption: "Component design system" },
    ],
    summary:
      "A browser-based motion design tool with a real-time collaborative canvas.",
    description:
      "Verse is a browser-based motion design tool — think Figma for motion. I'm the founding engineer, owning the rendering pipeline, the real-time sync layer, and the React front-end. We're now used by 1,200+ active studios and render over 8 million frames per month.",
    challenge:
      "Real-time collaborative editing of a time-based medium is genuinely hard. We needed sub-40ms sync between editors, a 60fps canvas even on mid-tier hardware, and a UX that didn't feel like a developer tool.",
    solution:
      "I built the sync layer on Yjs over WebSocket, with a Rust/WASM renderer for the canvas preview so we could hit 60fps without melting the main thread. The React front-end uses a custom CRDT-aware state manager so undo/redo works correctly across concurrent edits.",
    impact: [
      "1,200+ active studios on the platform",
      "8M+ frames rendered per month",
      "Sub-40ms round-trip sync between editors",
      "94% test coverage across 180k LOC of TypeScript",
    ],
    tags: ["React", "WebGL", "Yjs", "Rust/WASM", "Bun"],
    metrics: [
      { k: "Active studios", v: "1.2k" },
      { k: "Frames rendered", v: "8M+" },
      { k: "Round-trip sync", v: "<40ms" },
    ],
    gallery: ["Collaborative canvas", "WASM renderer", "CRDT sync layer"],
  },
  {
    id: "loom",
    slug: "loom",
    index: "04",
    name: "Loom OS",
    category: "Internal Platform",
    categoryGroup: "platform",
    year: "2023",
    role: "Tech Lead",
    duration: "Jan 2022 — Dec 2023",
    client: "Northwind Labs (full-time)",
    githubUrl: "https://github.com",
    liveUrl: "https://loom.example.com",
    accent: "#e8945a",
    thumbnail: "/images/projects/loom-thumb.jpg",
    heroImage: "/images/projects/loom-1.jpg",
    galleryImages: [
      { src: "/images/projects/loom-1.jpg", caption: "Unified deploy dashboard" },
      { src: "/images/projects/loom-2.jpg", caption: "Observability & tracing" },
      { src: "/images/projects/loom-thumb.jpg", caption: "Feature flag management" },
    ],
    summary:
      "An internal developer platform that cut deploy times from 22 to 4 minutes across 14 teams.",
    description:
      "Loom OS is the internal developer platform at Northwind Labs — a unified surface for deployments, observability, and feature flags across 14 product teams. I led the engineering team that designed and shipped it. The platform cut average deploy time by 82% and reduced monthly incidents by 37%.",
    challenge:
      "Northwind had 14 product teams each running their own deployment pipeline, observability stack, and incident process. Deploys took 22 minutes on average, and cross-team incidents were a recurring nightmare of context-switching.",
    solution:
      "We built a unified platform on Kubernetes with OpenTelemetry-based observability, a feature-flag service in Go, and a TypeScript SDK that teams could adopt incrementally. The platform was opinionated about the boring parts (deploy, observe, roll back) and permissive about everything else.",
    impact: [
      "Cut average deploy time from 22 to 4 minutes (−82%)",
      "Onboarded 14 product teams in 6 months",
      "Reduced monthly incidents by 37%",
      "Platform adopted by 100% of engineering org",
    ],
    tags: ["TypeScript", "Kubernetes", "OpenTelemetry", "Go", "Postgres"],
    metrics: [
      { k: "Deploy time", v: "-82%" },
      { k: "Teams onboarded", v: "14" },
      { k: "Incidents / mo", v: "-37%" },
    ],
    gallery: ["Unified deploy surface", "Feature flag service", "Observability dashboard"],
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "saas", label: "SaaS" },
  { id: "commerce", label: "Commerce" },
  { id: "creative", label: "Creative Tools" },
  { id: "platform", label: "Platforms" },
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

export const TESTIMONIALS = [
  {
    quote:
      "Aarav is the rare engineer who can hold an entire product in his head — from the database schema to the easing curve on a hover state. He shipped more in his first quarter than most teams do in a year.",
    name: "Priya Nair",
    title: "VP Product, Halcyon",
  },
  {
    quote:
      "We hired Aarav to build a storefront and got a motion system, a performance budget, and a design language in the process. The site feels like our brand finally has a home on the web.",
    name: "Marcus Webb",
    title: "Founder, Atlas Apparel",
  },
  {
    quote:
      "The kind of engineer you build a company around. Thoughtful, fast, and relentlessly focused on the things that actually matter to users.",
    name: "Lena Kowalski",
    title: "CEO, Verse Studio",
  },
];
