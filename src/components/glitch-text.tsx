export default function GlitchText({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="glitch-text relative inline-block">
      <span className="relative z-2">{children}</span>
      <span aria-hidden="true" className="glitch-r absolute inset-0">
        {children}
      </span>
      <span aria-hidden="true" className="glitch-b absolute inset-0">
        {children}
      </span>
    </span>
  );
}
