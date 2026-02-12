export default function Marquee({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const content = [...items, ...items, ...items];

  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-border-strong py-3.5">
      <div
        className={`inline-block ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {content.map((item, i) => (
          <span
            key={i}
            className="inline-block px-8 font-heading text-sm tracking-[3px] uppercase text-text-ghost"
          >
            {item}
            <span className="text-accent ml-8">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
