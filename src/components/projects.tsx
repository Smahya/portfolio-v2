import Link from "next/link";
import { FEATURED_PROJECTS } from "@/lib/data";
import ProjectCard from "./project-card";

export default function Projects() {
  return (
    <section
      id="work"
      className="px-5 sm:px-8 md:px-12 pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-30 max-w-[1200px] mx-auto"
    >
      <div className="section-label">{"// 002 — Selected Work"}</div>

      <div className="flex flex-col gap-6 sm:gap-8 md:gap-12">
        {FEATURED_PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

      <div className="mt-10 sm:mt-12 md:mt-16 text-center">
        <Link href="/projects" className="edgy-btn">
          <span>View All Projects</span>
        </Link>
      </div>
    </section>
  );
}
