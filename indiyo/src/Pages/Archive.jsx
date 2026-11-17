import { useCallback, useEffect, useState } from "react";
import ParallaxGalleryScroll from "../Components/ParallaxGalleryScroll";
import { PHOTOS, PRIMARY_LISTEN, RELEASES } from "../data/site";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { Reveal } from "../Components/Reveal";
import { DoorReveal } from "../Components/DoorReveal";
import { BrandIcon, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from "../Components/Icons";

export const Archive = () => {
  usePageMeta("Archive", "Photography and visuals from the INDIYO archive.");
  const [active, setActive] = useState(null); // index into PHOTOS, or null

  return (
    <>
      {/* Opening doors → interactive parallax wall */}
      <DoorReveal leftImage="/img/vault-1.webp" rightImage="/img/vault-2.webp" title="Archive">
        <ParallaxGalleryScroll />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(10,10,10,0.85)_100%)]" />
      </DoorReveal>

      {/* Editorial grid */}
      <section className="container-x py-24 md:py-36">
        <div className="mb-12 flex items-end justify-between border-t border-line pt-6 md:mb-16">
          <p className="label text-ash">Selected frames</p>
          <p className="label text-ash">{String(PHOTOS.length).padStart(2, "0")} images</p>
        </div>

        <div className="columns-2 gap-2.5 md:gap-6 lg:columns-3">
          {PHOTOS.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 3) * 90} className="mb-2.5 break-inside-avoid md:mb-6">
              <button
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-sm bg-smoke"
                aria-label={`Open image: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.w}
                  height={photo.h}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                />
                {photo.cover && (
                  <span className="label absolute top-3 left-3 rounded-full bg-ember px-3 py-1.5 text-[10px] text-ink">Artwork</span>
                )}
                <span className="label absolute bottom-3 left-3 rounded-full bg-ink/70 px-3 py-1.5 text-[10px] opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  {String(i + 1).padStart(2, "0")} — View
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {active !== null && <Lightbox index={active} onChange={setActive} />}
    </>
  );
};

function Lightbox({ index, onChange }) {
  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (dir) => onChange((index + dir + PHOTOS.length) % PHOTOS.length),
    [index, onChange],
  );
  useLockBodyScroll(true, close);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // basic swipe support
  const [touchX, setTouchX] = useState(null);
  const photo = PHOTOS[index];
  const release = photo.cover && RELEASES.find((r) => r.id === photo.cover);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fade-in fixed inset-0 z-[75] flex flex-col bg-ink/95 backdrop-blur-xl"
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        setTouchX(null);
      }}
    >
      <div className="container-x flex h-16 shrink-0 items-center justify-between md:h-20">
        <p className="label text-ash">
          {String(index + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
        </p>
        <button onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-bone/10" aria-label="Close" autoFocus>
          <FiX className="text-2xl" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={close}>
        <img
          key={photo.full}
          src={photo.full}
          alt={photo.alt}
          onClick={(e) => e.stopPropagation()}
          className="page-enter max-h-full max-w-full object-contain"
        />
        <NavArrow side="left" onClick={(e) => { e.stopPropagation(); step(-1); }} />
        <NavArrow side="right" onClick={(e) => { e.stopPropagation(); step(1); }} />
      </div>

      <div className="container-x flex flex-col items-center gap-4 py-5 text-center">
        <p className="text-sm text-ash">{photo.alt}</p>
        {release && (
          <a href={release.links[PRIMARY_LISTEN.key]} target="_blank" rel="noreferrer" className="btn btn-ember h-11">
            <BrandIcon name={PRIMARY_LISTEN.key} className="text-base" /> Listen to {release.title} <FiArrowUpRight className="text-base" />
          </a>
        )}
      </div>
    </div>
  );
}

function NavArrow({ side, onClick }) {
  const Icon = side === "left" ? FiChevronLeft : FiChevronRight;
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/60 transition-colors hover:border-bone md:grid ${
        side === "left" ? "left-6" : "right-6"
      }`}
    >
      <Icon className="text-xl" />
    </button>
  );
}
