import Hero from "@/components/portfolio/sections/hero";
import Marquee from "@/components/portfolio/sections/marquee";
import FeaturedWork from "@/components/portfolio/sections/featured-work";
import HorizontalScroll from "@/components/portfolio/sections/horizontal-scroll";
import AboutTeaser from "@/components/portfolio/sections/about-teaser";
import Testimonials from "@/components/portfolio/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee
        items={[
          "Software Developer",
          "Next.js",
          "Modern Experience",
          "Webflow",
          "Engineering Mindset",
          "TypeScript",
          "Ai Driven",
          "GSAP",
          "Enthusiast",
          "PostgreSQL",
          "Ctrl C + V",
          "Redis"
        ]}
        className="mt-20"
      />
      <FeaturedWork />
      <HorizontalScroll />
      <AboutTeaser />
      <Testimonials />
    </>
  );
}
