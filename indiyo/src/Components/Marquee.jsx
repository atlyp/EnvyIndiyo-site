/** Infinite horizontal ticker. Content is duplicated so the loop is seamless. */
export function Marquee({ items, duration = 30, className = "" }) {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 md:px-10">{t}</span>
          <span className="text-[0.5em]">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} role="marquee" aria-label={items.join(", ")}>
      <div className="marquee-track" style={{ "--marquee-duration": `${duration}s` }}>
        {row}
        {row}
      </div>
    </div>
  );
}
