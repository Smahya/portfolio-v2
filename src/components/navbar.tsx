"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-100 flex justify-between items-center px-5 sm:px-8 md:px-12 py-4 md:py-6 backdrop-blur-md bg-bg/80 border-b border-border-default">
      <div className="flex items-center gap-3">
        <div className="font-heading font-extrabold text-xl tracking-tight text-text-primary">
          S<span className="text-accent">.</span>
        </div>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex gap-8 items-center">
        <a href="#about" className="nav-link">
          About
        </a>
        <a href="#work" className="nav-link">
          Work
        </a>
        <a
          href="https://blog.salmasali.com/"
          target="_blank"
          rel="noopener"
          className="nav-link"
        >
          Blog ↗
        </a>
        <a href="mailto:ssalmamahya@gmail.com" className="nav-link text-accent">
          Contact
        </a>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-5 h-px bg-text-primary transition-all duration-300 ${open ? "rotate-45 translate-y-[3.5px]" : ""}`}
        />
        <span
          className={`block w-5 h-px bg-text-primary transition-all duration-300 ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`block w-5 h-px bg-text-primary transition-all duration-300 ${open ? "-rotate-45 -translate-y-[3.5px]" : ""}`}
        />
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-bg/95 backdrop-blur-md border-b border-border-default flex flex-col items-center gap-6 py-8">
          <a href="#about" className="nav-link" onClick={() => setOpen(false)}>
            About
          </a>
          <a href="#work" className="nav-link" onClick={() => setOpen(false)}>
            Work
          </a>
          <a
            href="https://blog.salmasali.com/"
            target="_blank"
            rel="noopener"
            className="nav-link"
            onClick={() => setOpen(false)}
          >
            Blog ↗
          </a>
          <a
            href="mailto:ssalmamahya@gmail.com"
            className="nav-link text-accent"
            onClick={() => setOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
