import { STACK } from "@/lib/data";

export default function About() {
  return (
    <section
      id="about"
      className="px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-30 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 max-w-[1200px] mx-auto"
    >
      <div>
        <div className="section-label">{"// 001 — About"}</div>
        <h2 className="font-heading font-bold text-[clamp(28px,4vw,52px)] leading-[1.1] text-text-primary mb-8">
          I craft digital
          <br />
          <span className="text-accent">experiences</span> that
          <br />
          feel alive.
        </h2>
      </div>
      <div className="md:pt-12">
        <p className="font-mono text-xs sm:text-[13px] leading-7 sm:leading-8 text-text-subtle mb-8">
          Frontend developer focused on building interfaces that are not just
          functional, but memorable. I work with modern frameworks and obsess
          over performance, accessibility, and the little details that make a
          product feel polished.
        </p>
        <div className="flex flex-wrap gap-2">
          {STACK.map((s) => (
            <span key={s} className="tech-pill">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
