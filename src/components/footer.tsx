export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 md:px-12 py-8 sm:py-10 md:py-12 flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-border-subtle">
      <div className="font-mono text-[11px] text-text-dark tracking-[1px]">
        © {new Date().getFullYear()} SALMA — ALL RIGHTS RESERVED
      </div>
      <div className="flex gap-4 sm:gap-6">
        <a
          href="https://github.com/Smahya"
          target="_blank"
          rel="noopener"
          className="nav-link text-[11px]"
        >
          GitHub
        </a>
        <a
          href="https://blog.salmasali.com/"
          target="_blank"
          rel="noopener"
          className="nav-link text-[11px]"
        >
          Blog
        </a>
        <a href="mailto:ssalmamahya@gmail.com" className="nav-link text-[11px]">
          Email
        </a>
      </div>
    </footer>
  );
}
