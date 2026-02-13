import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import NoiseCanvas from "@/components/noise-canvas";
import CursorFollower from "@/components/cursor-follower";
import Navbar from "@/components/navbar";
import ProjectCard from "@/components/project-card";
import Footer from "@/components/footer";

export const metadata = {
  title: "Projects — Salma",
  description:
    "All projects by Salma — frontend developer based in Accra, Ghana.",
};

export default function ProjectsPage() {
  const mainProjects = PROJECTS.filter((p) => p.category === "main");
  const sideProjects = PROJECTS.filter((p) => p.category === "side");

  return (
    <>
      <NoiseCanvas />
      <CursorFollower />

      <div className="relative z-2 min-h-screen bg-bg">
        <Navbar />

        {/* Header */}
        <section className="pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 md:pb-20 px-5 sm:px-8 md:px-12 max-w-[1200px] mx-auto">
          <Link
            href="/"
            className="font-mono text-[11px] tracking-[4px] uppercase text-text-ghost no-underline hover:text-accent transition-colors duration-300 mb-6 sm:mb-8 inline-block"
          >
            ← Back home
          </Link>
          <h1 className="font-heading font-extrabold text-[clamp(32px,6vw,80px)] leading-none tracking-[-2px] text-text-primary mb-4">
            ALL{" "}
            <span className="bg-gradient-to-br from-accent to-accent-cyan bg-clip-text text-transparent">
              PROJECTS
            </span>
          </h1>
          <p className="font-mono text-xs sm:text-sm text-text-faint leading-[1.8] max-w-[520px]">
            A collection of professional work and personal experiments — from
            fintech platforms to fun side projects.
          </p>
        </section>

        {/* Main Projects */}
        <section className="px-5 sm:px-8 md:px-12 pb-12 sm:pb-16 md:pb-20 max-w-[1200px] mx-auto">
          <div className="section-label">{"// 001 — Professional Work"}</div>
          <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
            {mainProjects.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* Side Projects */}
        <section className="px-5 sm:px-8 md:px-12 pt-6 sm:pt-8 md:pt-10 pb-16 sm:pb-20 md:pb-30 max-w-[1200px] mx-auto">
          <div className="section-label">{"// 002 — Side Projects"}</div>
          <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
            {sideProjects.map((p, i) => (
              <ProjectCard
                key={p.title}
                project={p}
                index={mainProjects.length + i}
              />
            ))}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
