import { Link } from "react-router";
import { FEATURED_RELEASE, PHOTOS, PRIMARY_LISTEN, RELEASES, STREAMING, TOUR } from "../data/site";
import { PRODUCTS } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { Marquee } from "../Components/Marquee";
import { Reveal } from "../Components/Reveal";
import { SectionHeader } from "../Components/SectionHeader";
import { TourList } from "../Components/TourList";
import { ProductCard } from "../Components/ProductCard";
import { NewsletterForm } from "../Components/NewsletterForm";
import { BrandIcon, FiArrowRight, FiArrowUpRight } from "../Components/Icons";

export const Home = () => {
  usePageMeta(null);
  const featured = FEATURED_RELEASE;
  const featuredLinks = platformLinks(featured);
  const photo = (file) => PHOTOS.find((p) => p.src.includes(file));

  return (
    <>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative h-[100svh] min-h-[600px] overflow-hidden" aria-label="Introduction">
        <picture>
          <source media="(min-width: 768px)" srcSet="/img/portrait-bw-2000.webp" />
          <img
            src="/img/portrait-bw-1000.webp"
            alt="INDIYO"
            fetchPriority="high"
            className="hero-img absolute inset-0 size-full object-cover object-[38%_40%] md:object-[50%_42%]"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/50 via-transparent to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-end">
          <div className="container-x pb-4 md:pb-6">
            <div className="fade-in mb-6 flex flex-col gap-6 md:mb-4 md:flex-row md:items-end md:justify-between" style={{ "--d": "900ms" }}>
              <div>
                <p className="label mb-3 flex items-center gap-3 text-bone/80">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-ember opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-ember" />
                  </span>
                  Out now everywhere
                </p>
                <p className="display text-5xl md:text-7xl">{featured.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 md:flex md:gap-3">
                <a href={PRIMARY_LISTEN.url} target="_blank" rel="noreferrer" className="btn btn-ember max-md:h-12 max-md:px-3">
                  <BrandIcon name={PRIMARY_LISTEN.key} className="text-base" /> Listen now
                </a>
                <a href="#music" className="btn btn-ghost backdrop-blur-sm max-md:h-12 max-md:px-3">
                  Platforms <FiArrowRight className="text-base" />
                </a>
              </div>
            </div>
          </div>

          <h1 className="overflow-hidden">
            <span className="sr-only">INDIYO</span>
            <span aria-hidden="true" className="display hero-rise block text-[40.5vw] leading-[0.86] pb-[1.5vw] tracking-[-0.02em] md:text-[19vw] md:px-10 max-md:text-center" style={{ "--d": "250ms" }}>
              Indiyo
            </span>
          </h1>
        </div>
      </section>

      <Marquee
        items={["Too Hot — out now", "Mi Chico Remix (Mi Chica)", "Indiyo", "Stream everywhere"]}
        className="display bg-ember py-4 text-3xl text-ink md:py-5 md:text-5xl"
        duration={28}
      />

      {/* ───────────────────────── MUSIC ───────────────────────── */}
      <section id="music" className="container-x scroll-mt-20 py-24 md:py-40">
        <SectionHeader index="01" kicker="Featured release" title="Music" />

        <div className="mt-14 grid items-start gap-12 md:mt-20 md:grid-cols-12 md:gap-16">
          <Reveal className="md:sticky md:top-28 md:col-span-6 lg:col-span-7">
            <div className="group relative">
              <div className="absolute -inset-6 rounded-full bg-ember/25 opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
              <img
                src={featured.cover}
                alt={`${featured.title} cover art`}
                loading="lazy"
                width="1600"
                height="1600"
                className="relative aspect-square w-full rounded-sm object-cover shadow-[0_40px_120px_-30px_rgba(255,90,31,0.45)]"
              />
            </div>
          </Reveal>

          <div className="md:col-span-6 lg:col-span-5 md:pt-4">
            <Reveal>
              <p className="label mb-4 text-ash">
                {featured.type} <span className="mx-2 text-bone/30">/</span> {formatDate(featured.date)}
              </p>
              <h3 className="display mb-6 text-7xl md:text-8xl">{featured.title}</h3>
              <p className="mb-12 max-w-md text-lg leading-relaxed text-bone/70">{featured.blurb}</p>
            </Reveal>

            <ul className="border-t border-line">
              {featuredLinks.map((s, i) => (
                <Reveal as="li" key={s.key} delay={i * 70}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between border-b border-line py-5 transition-[padding,color] duration-500 hover:pl-3 hover:text-ember"
                  >
                    <span className="flex items-center gap-4 text-lg">
                      <BrandIcon name={s.key} className="text-xl" />
                      {s.name}
                    </span>
                    <span className="label flex items-center gap-2 text-ash transition-colors group-hover:text-ember">
                      Listen <FiArrowUpRight className="text-base transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </ul>
            <Reveal>
              <a href={PRIMARY_LISTEN.url} target="_blank" rel="noreferrer" className="label link-line mt-8 inline-block text-ash hover:text-bone">
                Full catalogue on {PRIMARY_LISTEN.name} →
              </a>
            </Reveal>
          </div>
        </div>

        {/* Discography */}
        <div className="mt-16 md:mt-36">
          <Reveal className="mb-8 flex items-end justify-between border-t border-line pt-6">
            <p className="label text-ash">Discography</p>
            <p className="label text-ash">{String(RELEASES.length).padStart(2, "0")} releases</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {RELEASES.map((r, i) => (
              <Reveal key={r.id} delay={i * 100}>
                <ReleaseCard release={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── TOUR ───────────────────────── */}
      <section id="tour" className="scroll-mt-20 bg-coal py-24 md:py-40">
        <div className="container-x">
          <SectionHeader
            index="02"
            kicker="Live"
            title="Tour"
            aside={
              <Link to="/join" className="label link-line text-ash hover:text-bone">
                Get pre-sale access →
              </Link>
            }
          />
          <div className="mt-10 md:mt-16">
            <TourList shows={TOUR} />
          </div>
        </div>
      </section>

      {/* ───────────────────────── SHOP ───────────────────────── */}
      <section className="container-x py-24 md:py-40">
        <SectionHeader
          index="03"
          kicker="Store"
          title="Shop"
          aside={
            <Link to="/shop" className="btn btn-ghost">
              View all <FiArrowRight className="text-base" />
            </Link>
          }
        />
        <div className="snap-row mt-10 gap-3 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 md:mt-20 lg:grid-cols-3">
          {PRODUCTS.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className="w-[76%] sm:w-auto">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────────────── ARCHIVE TEASER ───────────────────────── */}
      <section className="container-x pb-24 md:pb-40">
        <SectionHeader index="04" kicker="Photography" title="Archive" />
        <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-12 md:gap-5">
          <Reveal className="col-span-2 md:col-span-7">
            <TeaserImage photo={photo("city-night")} className="aspect-[4/5] md:aspect-[5/6]" />
          </Reveal>
          <div className="col-span-2 grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1 md:gap-5">
            <Reveal delay={100}><TeaserImage photo={photo("sunset")} className="aspect-square md:aspect-[5/4]" /></Reveal>
            <Reveal delay={200}><TeaserImage photo={photo("racing-jacket")} className="aspect-square md:aspect-[5/4]" /></Reveal>
          </div>
        </div>
        <Reveal className="mt-10 flex justify-center">
          <Link to="/archive" className="btn btn-primary">
            Enter the archive <FiArrowRight className="text-base" />
          </Link>
        </Reveal>
      </section>

      {/* ───────────────────────── JOIN CTA ───────────────────────── */}
      <section className="relative overflow-hidden">
        <img src="/img/sunset-1600.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_30%]" />
        <div className="absolute inset-0 bg-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink" />
        <div className="container-x relative py-32 md:py-48">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="label mb-6 text-ember">The list</p>
            <h2 className="display mb-6 text-[clamp(3.5rem,10vw,9rem)]">First to know.</h2>
            <p className="mx-auto mb-10 max-w-md text-lg text-bone/75">
              Pre-sale codes, unreleased snippets and drops — straight to your inbox before they hit anywhere else.
            </p>
            <div className="flex justify-center">
              <NewsletterForm compact />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

/** Map a release's per-platform links onto the STREAMING list (name + icon). */
function platformLinks(release) {
  return STREAMING.filter((s) => release.links[s.key]).map((s) => ({ ...s, url: release.links[s.key] }));
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function ReleaseCard({ release }) {
  const links = platformLinks(release);
  return (
    <article className="group">
      <a
        href={links[0].url}
        target="_blank"
        rel="noreferrer"
        className="relative mb-5 block overflow-hidden rounded-sm bg-smoke"
        aria-label={`Listen to ${release.title} on ${links[0].name}`}
      >
        <img
          src={release.coverSmall}
          alt={`${release.title} cover art`}
          loading="lazy"
          width="800"
          height="800"
          className="aspect-square w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
        />
        <span className="absolute inset-0 grid place-items-center bg-ink/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <span className="grid size-16 place-items-center rounded-full bg-ember text-ink">
            <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          </span>
        </span>
      </a>
      <h3 className="mb-1 text-[0.95rem] font-medium leading-snug sm:text-lg">{release.title}</h3>
      <p className="label mb-4 text-[10px] text-ash sm:text-[0.6875rem]">{release.type} · {formatDate(release.date)}</p>
      <div className="flex gap-4">
        {links.map((s) => (
          <a
            key={s.key}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${release.title} on ${s.name}`}
            title={s.name}
            className="text-lg text-bone/60 transition-colors hover:text-ember"
          >
            <BrandIcon name={s.key} />
          </a>
        ))}
      </div>
    </article>
  );
}

function TeaserImage({ photo, className = "" }) {
  return (
    <Link to="/archive" className={`group relative block overflow-hidden rounded-sm bg-smoke ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
      />
    </Link>
  );
}
