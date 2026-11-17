import { useEffect, useRef } from "react";

/**
 * DoorReveal — the Archive "opening doors" intro.
 *
 * A tall section with a sticky, full-screen stage. Two photo "doors" cover
 * the stage and slide apart as you scroll, while the content behind them
 * grows from 80% to full size. Scroll progress is computed in JS (not CSS
 * scroll-timelines) so it works in Safari and Firefox too.
 *
 * Styles are written straight to the DOM inside a rAF loop — no React
 * re-render per scroll frame.
 */
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function DoorReveal({ leftImage, rightImage, title, children }) {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const stageRef = useRef(null);
  const titleRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      // doors finish opening at 70% of the section's scroll distance
      const raw = reduce ? 1 : clamp(-rect.top / (travel * 0.7));
      const p = easeInOut(raw);

      leftRef.current.style.transform = `translate3d(${-101 * p}%,0,0)`;
      rightRef.current.style.transform = `translate3d(${101 * p}%,0,0)`;
      stageRef.current.style.transform = `scale(${0.8 + 0.2 * p})`;
      stageRef.current.style.filter = `brightness(${0.35 + 0.65 * p})`;
      titleRef.current.style.opacity = String(1 - clamp(raw * 3));
      titleRef.current.style.transform = `translate3d(0,${-40 * raw}px,0)`;
      hintRef.current.style.opacity = String(clamp((raw - 0.85) / 0.15));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const door = "absolute inset-y-0 w-1/2 overflow-hidden will-change-transform";
  const doorImg = "absolute inset-0 size-full object-cover";

  return (
    <section ref={sectionRef} className="relative h-[220svh] bg-ink" aria-label="Archive intro">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Content behind the doors */}
        <div ref={stageRef} className="absolute inset-0 origin-center will-change-transform">
          {children}
        </div>

        {/* Left door */}
        <div ref={leftRef} className={`${door} left-0 z-10 border-r border-bone/10`}>
          <img src={leftImage} alt="" className={`${doorImg} object-[100%_30%]`} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/30 to-ink/10" />
        </div>

        {/* Right door */}
        <div ref={rightRef} className={`${door} right-0 z-10 border-l border-bone/10`}>
          <img src={rightImage} alt="" className={`${doorImg} object-[0%_30%]`} />
          <div className="absolute inset-0 bg-gradient-to-l from-ink/70 via-ink/30 to-ink/10" />
        </div>

        {/* Title sitting across the seam — fades as the doors open */}
        <div ref={titleRef} className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
          <p className="label fade-in mb-5 text-bone/70" style={{ "--d": "400ms" }}>Photography / Visuals</p>
          <h1>
            <span className="display fade-in block text-[clamp(4.5rem,17vw,16rem)]" style={{ "--d": "150ms", textShadow: "0 10px 50px rgba(0,0,0,0.55)" }}>
              {title}
            </span>
          </h1>
          <p className="label fade-in mt-8 flex flex-col items-center gap-3 text-bone/70" style={{ "--d": "1100ms" }}>
            Scroll to open
            <span className="block h-10 w-px animate-pulse bg-bone/50" />
          </p>
        </div>

        {/* Hint once fully open */}
        <div ref={hintRef} className="pointer-events-none absolute inset-x-0 bottom-0 z-20 opacity-0">
          <div className="container-x flex items-end justify-between pb-8">
            <p className="label text-bone/70">Drag or swipe to explore</p>
            <p className="label text-bone/70">Keep scrolling ↓</p>
          </div>
        </div>
      </div>
    </section>
  );
}
