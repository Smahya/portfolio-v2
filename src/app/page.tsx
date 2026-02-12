import NoiseCanvas from "@/components/noise-canvas";
import CursorFollower from "@/components/cursor-follower";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import About from "@/components/about";
import Projects from "@/components/projects";
import CTA from "@/components/cta";
import Footer from "@/components/footer";
import { STACK } from "@/lib/data";

export default function Home() {
  return (
    <>
      <NoiseCanvas />
      <CursorFollower />

      <div className="relative z-2 min-h-screen bg-bg">
        <Navbar />
        <Hero />
        <Marquee items={STACK} />
        <Marquee
          items={[
            "Frontend Development",
            "UI Engineering",
            "Performance",
            "Design Systems",
          ]}
          reverse
        />
        <About />
        <Projects />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
