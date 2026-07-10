import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AnimatedHeading from "@/components/portfolio/animated-heading";
import Magnetic from "@/components/portfolio/magnetic";

export default function NotFound() {
  return (
    <section className="section-pad px-6 lg:px-10 pt-36 lg:pt-44 min-h-[80vh] flex items-center">
      <div className="mx-auto max-w-[1600px] w-full">
        <span className="font-mono text-[11px] uppercase tracking-widest text-emerald">
          [ 404 ] Not found
        </span>
        <AnimatedHeading
          as="h1"
          onMount
          className="mt-4 font-display text-6xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tight text-bone"
        >
          <span className="split-line">
            <span className="word inline-block">This page</span>
          </span>
          <span className="split-line">
            <span className="word inline-block italic font-display font-normal text-emerald">
              doesn't exist
            </span>
            <span className="word inline-block">.</span>
          </span>
        </AnimatedHeading>
        <p className="mt-8 text-muted-foreground leading-relaxed max-w-md">
          The link may be broken, or the page may have been moved. Head back
          to the index and start from there.
        </p>
        <div className="mt-8">
          <Magnetic strength={0.4}>
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full bg-emerald text-ink pl-6 pr-2 py-2 font-medium hover:bg-bone transition-colors"
            >
              Back to index
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-emerald group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
