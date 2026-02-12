"use client";

import { useState } from "react";
import type { Project } from "@/lib/data";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card grid grid-cols-[1fr_auto] md:grid-cols-[auto_1fr_auto] gap-4 sm:gap-6 md:gap-12 items-center p-5 sm:p-7 md:p-10 border border-border-medium no-underline text-inherit relative overflow-hidden cursor-pointer"
      style={{
        background: hovered ? "#0f0f0f" : "transparent",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover accent line */}
      <div
        className="absolute left-0 top-0 w-[3px] h-full transition-opacity duration-400"
        style={{
          background: project.color,
          opacity: hovered ? 1 : 0,
        }}
      />

      <span
        className="project-num font-heading font-extrabold text-[36px] sm:text-[48px] md:text-[64px] leading-none transition-all duration-400 hidden md:block"
        style={{
          WebkitTextStroke: "1px #333",
          WebkitTextFillColor: "transparent",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <div className="flex items-center gap-3 mb-1 md:mb-2">
          <span
            className="font-heading font-extrabold text-sm leading-none md:hidden"
            style={{ color: project.color }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-heading font-bold text-lg sm:text-xl md:text-[28px] text-text-primary">
            {project.title}
          </h3>
        </div>
        <p className="font-mono text-[11px] sm:text-xs text-text-faint leading-[1.7]">
          {project.desc}
        </p>
        <div className="flex flex-wrap gap-2 mt-3 sm:mt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] text-text-dim tracking-[1px] uppercase"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <span
        className="font-mono text-lg inline-block transition-all duration-400 self-start md:self-center mt-1 md:mt-0"
        style={{
          color: hovered ? project.color : "#333",
          transform: hovered ? "translate(4px, -4px)" : "none",
        }}
      >
        ↗
      </span>
    </a>
  );
}
