export default function CTA() {
  return (
    <section className="relative px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-30 text-center overflow-hidden border-y border-border-default">
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, #0a0a0a 2px, #0a0a0a 4px)",
        }}
      />

      <div className="relative">
        <p className="font-mono text-[11px] tracking-[3px] sm:tracking-[4px] uppercase text-text-dark mb-4 sm:mb-6">
          Got an idea? Let&apos;s build it.
        </p>
        <h2 className="font-heading font-extrabold text-[clamp(32px,6vw,80px)] text-text-primary leading-none mb-8 sm:mb-10 md:mb-12 tracking-[-2px]">
          LET&apos;S <span className="text-accent">TALK</span>
          <span className="text-accent-pink">.</span>
        </h2>
        <a href="mailto:ssalmamahya@gmail.com" className="edgy-btn">
          <span>Start a Conversation</span>
        </a>
      </div>
    </section>
  );
}
