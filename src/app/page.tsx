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
          "Engineer / Designer / Motion-tinkerer",
          "Mentor / Writer",
          "Available Q3 2026",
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
