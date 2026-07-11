export const PROFILE = {
  name: "Siyam Mahdi",
  firstName: "Siyam",
  lastName: "Mahdi",
  initials: "SM",
  role: "Full-Stack Developer",
  subRole: "Software Developer · Motion Systems",
  tagline: "I build fast, considered software — end to end.",
  longTagline:
    "Seven years designing and engineering web products where the seams between design, motion, and backend logic are deliberately invisible.",
  location: "Dhaka, BD",
  timezone: "Asia/Dhaka",
  availability: "Open to opportunities & contract work - Q3 2026",
  email: "siyammahdi1@gmail.com",
  phone: "+880 1635483536",
  resumeUrl: "#",
  social: [
    { label: "GitHub", href: "https://github.com/Siyammahdi", handle: "@Siyammahdi" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/",
      handle: "/in/siyammahdi",
    },
    { label: "X / Twitter", href: "https://x.com", handle: "@siyam_mahdi" },
    { label: "Read.cv", href: "https://read.cv", handle: "/aaravmehta" },
  ],
  stats: [
    { label: "Years shipping", value: 3, suffix: "+" },
    { label: "Projects launched", value: 32, suffix: "" },
    { label: "Open-source works", value: 4800, suffix: "+" },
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
    id: "wahuu-workspace",
    slug: "wahuu-workspace",
    index: "01",
    name: "Wahuu - Ai Workspace",
    category: "Intellegent Tool",
    categoryGroup: "ai",
    year: "2026",
    role: "Founding Engineer",
    duration: "Mar 2026 — Present",
    client: "Personal Project",
    githubUrl: "https://github.com",
    liveUrl: "https://wahuai.lovable.app",
    accent: "#d4ff3f",
    thumbnail: "/images/projects/ai.png",
    heroImage: "/images/projects/verse-1.jpg",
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
    id: "an-nahda",
    slug: "an-nahda",
    index: "02",
    name: "Nahda Academy - Learning Platform",
    category: "Learning Management System",
    categoryGroup: "learning",
    year: "2024",
    role: "Lead Full-Stack Developer",
    duration: "Aug 2023 — Mar 2024",
    client: "An-Nahda Academy",
    githubUrl: "https://github.com/Siyammahdi/an-nahda-academy",
    liveUrl: "https://an-nahda-academy.vercel.app",
    accent: "#e8945a",
    thumbnail: "/images/projects/learning.png",
    heroImage: "/images/projects/halcyon-1.jpg",
    galleryImages: [
      {
        src: "/images/projects/halcyon-1.jpg",
        caption: "Landing page with modern educational branding",
      },
      {
        src: "/images/projects/halcyon-2.jpg",
        caption: "Course catalog and learning dashboard",
      },
      {
        src: "/images/projects/halcyon-thumb.jpg",
        caption: "Student management and administrative panel",
      },
    ],
    summary:
      "A full-stack Learning Management System (LMS) built for An-Nahda Academy featuring course management, student enrollment, authentication, and an intuitive admin dashboard.",
    description:
      "An-Nahda Academy is a modern Learning Management System designed to streamline online education for both students and administrators. I led the development of the entire platform, including the public website, course management system, authentication, student enrollment workflow, teacher dashboard, and administration panel. The platform emphasizes performance, scalability, and an excellent user experience across all devices.",
    challenge:
      "The academy required a centralized platform to manage students, courses, teachers, admissions, and educational content while keeping the interface simple for users with varying technical backgrounds.",
    solution:
      "I architected the application using Next.js and a modular full-stack architecture, implementing secure authentication, role-based authorization, course management, student enrollment, dashboard analytics, and responsive UI components. The application was optimized with server-side rendering, code splitting, and image optimization to deliver excellent performance and SEO.",
    impact: [
      "Designed and developed the complete LMS from frontend to backend.",
      "Implemented secure authentication with role-based access control.",
      "Built course, student, and teacher management modules.",
      "Created a responsive admin dashboard for managing educational content.",
      "Optimized performance using Next.js rendering strategies and modern web best practices.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Redux Toolkit",
    ],
    metrics: [
      {
        k: "Modules",
        v: "15+",
      },
      {
        k: "Responsive",
        v: "100%",
      },
      {
        k: "Role",
        v: "Lead Full Stack",
      },
    ],
    gallery: [
      "Landing Page",
      "Course Management",
      "Student Dashboard",
      "Teacher Dashboard",
      "Admin Panel",
    ],
  },

  {
    id: "nest-mart",
    slug: "nest-mart",
    index: "03",
    name: "Nest Mart - E-Commerce Platform",
    category: "E-Commerce Platform",
    categoryGroup: "ecommerce",
    year: "2025",
    role: "Sole Full-Stack Developer",
    duration: "Oct 2024 — Feb 2025",
    client: "Personal Project",
    githubUrl: "https://github.com/Siyammahdi/nest-mart",
    liveUrl: "https://nest-mart-livid.vercel.app",
    accent: "#d4ff3f",
    thumbnail: "/images/projects/nest-mart.png",
    heroImage: "/images/projects/atlas-1.jpg",
    galleryImages: [
      {
        src: "/images/projects/atlas-1.jpg",
        caption: "Modern storefront with responsive shopping experience",
      },
      {
        src: "/images/projects/atlas-2.jpg",
        caption: "Product catalog with filtering and search",
      },
      {
        src: "/images/misc/ui-design.jpg",
        caption: "Checkout flow and reusable design system",
      },
    ],
    summary:
      "A modern full-stack grocery e-commerce platform featuring authentication, product browsing, cart management, secure checkout, and an intuitive admin dashboard.",
    description:
      "Nest Mart Grocery is a full-stack e-commerce application built to provide a smooth online grocery shopping experience. I designed and developed the entire platform independently, including the customer storefront, authentication, shopping cart, checkout flow, order management, and admin dashboard. The project focuses on performance, responsive design, and scalable architecture using modern web technologies.",
    challenge:
      "Building a complete e-commerce system required handling authentication, cart persistence, product management, order processing, and responsive UI while maintaining excellent performance and a seamless user experience.",
    solution:
      "I developed the application using Next.js with a scalable component architecture, implementing secure authentication, dynamic product filtering, persistent cart functionality, and an admin dashboard for managing products and orders. Performance optimizations such as image optimization, lazy loading, and server-side rendering were applied to improve loading speed and SEO.",
    impact: [
      "Built the complete application independently from frontend to backend.",
      "Implemented secure authentication and protected dashboard routes.",
      "Developed product management and order management features.",
      "Optimized performance with Next.js rendering strategies and image optimization.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Express.js",
      "Node.js",
      "JWT",
      "Redux Toolkit",
    ],
    metrics: [
      { k: "Pages", v: "20+" },
      { k: "Responsive", v: "100%" },
      { k: "Role", v: "Full Stack" },
    ],
    gallery: [
      "Homepage",
      "Product Details",
      "Shopping Cart",
      "Checkout",
      "Admin Dashboard",
    ],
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
