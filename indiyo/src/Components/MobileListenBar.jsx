import { useEffect, useState } from "react";
import { FEATURED_RELEASE, PRIMARY_LISTEN } from "../data/site";
import { BrandIcon } from "./Icons";

/**
 * Phone-only floating "Now streaming" pill. Slides up once the visitor has
 * scrolled past the first screen, so the music is always one tap away.
 */
export function MobileListenBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-3 z-30 transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <a
        href={PRIMARY_LISTEN.url}
        target="_blank"
        rel="noreferrer"
        tabIndex={show ? 0 : -1}
        className="flex items-center gap-3 rounded-2xl border border-bone/10 bg-coal/85 p-2 pr-2 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl active:scale-[0.98]"
        aria-label={`Listen to ${FEATURED_RELEASE.title} on ${PRIMARY_LISTEN.name}`}
      >
        <img src={FEATURED_RELEASE.coverSmall} alt="" className="size-11 shrink-0 rounded-lg object-cover" />
        <span className="min-w-0 flex-1">
          <span className="label flex items-center gap-2 text-[9px] text-ash">
            <EqBars /> Now streaming
          </span>
          <span className="block truncate text-[0.95rem] font-medium">{FEATURED_RELEASE.title}</span>
        </span>
        <span className="label flex h-11 shrink-0 items-center gap-2 rounded-xl bg-ember px-4 text-[10px] text-ink">
          <BrandIcon name={PRIMARY_LISTEN.key} className="text-sm" /> Listen
        </span>
      </a>
    </div>
  );
}

/** Tiny animated equalizer. */
function EqBars() {
  return (
    <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
      {[0, 200, 400].map((d) => (
        <span key={d} className="eq-bar w-[2px] bg-ember" style={{ animationDelay: `${d}ms` }} />
      ))}
    </span>
  );
}
