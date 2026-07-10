"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiPostgresql,
  SiRedis,
  SiVercel,
  SiFigma,
  SiGsap,
  SiTrpc,
  SiPrisma,
  SiShopify,
  SiSanity,
  SiWebgl,
  SiKubernetes,
  SiOpentelemetry,
  SiGo,
  SiClickhouse,
  SiBun,
} from "react-icons/si";
import { Zap, GitBranch, Palette, Box, Boxes, Network } from "lucide-react";

const ICON_MAP: Record<string, { Icon: React.ElementType; color: string }> = {
  "React 19": { Icon: SiReact, color: "#61DAFB" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  "Next.js 16": { Icon: SiNextdotjs, color: "#FFFFFF" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Node.js": { Icon: SiNodedotjs, color: "#339933" },
  GSAP: { Icon: SiGsap, color: "#88CE02" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  Prisma: { Icon: SiPrisma, color: "#2D3748" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  Redis: { Icon: SiRedis, color: "#DC382D" },
  "Redis Streams": { Icon: SiRedis, color: "#DC382D" },
  tRPC: { Icon: SiTrpc, color: "#2596BE" },
  Vercel: { Icon: SiVercel, color: "#FFFFFF" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  Shopify: { Icon: SiShopify, color: "#7AB55C" },
  Sanity: { Icon: SiSanity, color: "#F03E2F" },
  "Edge Runtime": { Icon: Zap, color: "#d4ff3f" },
  WebGL: { Icon: SiWebgl, color: "#990000" },
  "Rust/WASM": { Icon: Boxes, color: "#DEA584" },
  Yjs: { Icon: Network, color: "#FFFFFF" },
  Bun: { Icon: SiBun, color: "#000000" },
  Kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
  OpenTelemetry: { Icon: SiOpentelemetry, color: "#425CC7" },
  Go: { Icon: SiGo, color: "#00ADD8" },
  ClickHouse: { Icon: SiClickhouse, color: "#FFCC01" },
  "Framer Motion": { Icon: Zap, color: "#FF0066" },
  Lenis: { Icon: GitBranch, color: "#d4ff3f" },
  Tokens: { Icon: Palette, color: "#e8945a" },
  Docs: { Icon: Box, color: "#8a8a82" },
  Lighthouse: { Icon: Zap, color: "#d4ff3f" },
  RUM: { Icon: GitBranch, color: "#d4ff3f" },
  Flamegraphs: { Icon: Zap, color: "#e8945a" },
  Vitals: { Icon: Zap, color: "#d4ff3f" },
  Hiring: { Icon: Box, color: "#e8945a" },
  Mentoring: { Icon: Box, color: "#d4ff3f" },
  Architecture: { Icon: Boxes, color: "#8a8a82" },
  RFCs: { Icon: Box, color: "#d4ff3f" },
  "Radix UI": { Icon: Box, color: "#d4ff3f" },
};

export default function TechIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const entry = ICON_MAP[name];
  if (!entry) return null;
  const { Icon, color } = entry;
  return <Icon className={className} style={{ color }} />;
}

export function hasTechIcon(name: string): boolean {
  return !!ICON_MAP[name];
}
