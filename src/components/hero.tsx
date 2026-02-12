"use client";

import { useState, useEffect } from "react";
import GlitchText from "./glitch-text";

export default function Hero() {
  const [time, setTime] = useState<Date | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

  return (
    <section className="min-h-screen flex flex-col justify-center px-5 sm:px-8 md:px-12 pt-24 sm:pt-28 md:pt-30 pb-12 md:pb-20 relative overflow-hidden">
      {/* Scanline effect */}
      <div
        className="absolute left-0 w-full h-0.5 pointer-events-none animate-scanline"
        style={{
          background:
            "linear-gradient(to right, transparent, #00FF8833, transparent)",
        }}
      />

      <div className="max-w-[900px]">
        <div className="font-mono text-[10px] sm:text-[11px] tracking-[3px] sm:tracking-[4px] uppercase text-accent mb-4 sm:mb-6 flex items-center gap-2.5">
          <span className="status-dot" />
          Available for work — {time ? formatTime(time) : "--:--:--"} GMT
        </div>

        <h1 className="font-heading font-extrabold text-[clamp(28px,8vw,110px)] leading-[0.95] tracking-[-2px] md:tracking-[-3px] text-text-primary mb-6 sm:mb-8">
          <GlitchText>SALMA</GlitchText>
          <br />
          <span
            className="text-text-dark"
            style={{ WebkitTextStroke: "1px #555" }}
          >
            BUILDS
          </span>
          <br className="sm:hidden" />{" "}
          <span className="bg-linear-to-br from-accent to-accent-cyan bg-clip-text text-transparent">
            FRONTENDS
          </span>
        </h1>

        <p className="font-mono text-xs sm:text-sm leading-[1.8] text-text-faint max-w-[480px] mb-8 sm:mb-12">
          Converting UI designs into performant, pixel-perfect applications that
          solve real problems. Based in{" "}
          <span className="text-text-secondary border-b border-dashed border-text-dim">
            Accra, Ghana
          </span>
          .
        </p>

        <div className="flex gap-4 sm:gap-6 items-center flex-wrap">
          <a href="#work" className="edgy-btn">
            <span>View Work</span>
          </a>
          <a
            href="mailto:ssalmamahya@gmail.com"
            className="font-mono text-[10px] sm:text-xs tracking-[2px] uppercase text-text-ghost no-underline transition-colors duration-300 hover:text-text-primary"
          >
            ssalmamahya@gmail.com →
          </a>
        </div>
      </div>

      {/* Decorative circles — hidden on mobile */}
      <div
        className="absolute right-12 top-1/2 w-[300px] h-[300px] border border-border-default rounded-full hidden lg:flex items-center justify-center"
        style={{
          transform: `translateY(-50%) rotate(${scrollY * 0.05}deg)`,
        }}
      >
        <div className="w-[200px] h-[200px] border border-border-medium rounded-full flex items-center justify-center">
          <div className="w-[100px] h-[100px] border border-border-strong rounded-full flex items-center justify-center font-mono text-[10px] text-text-dark tracking-[2px]">
            FE DEV
          </div>
        </div>
      </div>
    </section>
  );
}
