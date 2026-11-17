import { Reveal } from "./Reveal";

/** Numbered section heading: "01 — Music" kicker over a big display title. */
export function SectionHeader({ index, kicker, title, aside, className = "" }) {
  return (
    <div className={`flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-end md:justify-between ${className}`}>
      <Reveal>
        <p className="label mb-5 text-ash">
          {index && <span className="text-ember">{index}</span>}
          {index && <span className="mx-3">—</span>}
          {kicker}
        </p>
        <h2 className="display text-[clamp(3.25rem,9vw,8.5rem)]">{title}</h2>
      </Reveal>
      {aside && <Reveal delay={120}>{aside}</Reveal>}
    </div>
  );
}
