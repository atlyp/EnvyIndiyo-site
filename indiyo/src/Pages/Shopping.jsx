import { useMemo, useState } from "react";
import { Link } from "react-router";
import { PRODUCTS } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { ProductCard } from "../Components/ProductCard";
import { Reveal } from "../Components/Reveal";
import { Marquee } from "../Components/Marquee";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "soldout", label: "Sold out" },
];

export const Shopping = () => {
  usePageMeta("Shop", "Official INDIYO store — limited drops, apparel and more.");
  const [filter, setFilter] = useState("all");

  const products = useMemo(
    () =>
      PRODUCTS.filter((p) =>
        filter === "all" ? true : filter === "available" ? p.inStock : !p.inStock,
      ),
    [filter],
  );

  return (
    <>
      <header className="container-x pt-32 pb-12 md:pt-44 md:pb-16">
        <Reveal>
          <p className="label mb-5 text-ash">Official store</p>
          <h1 className="display text-[clamp(4.5rem,16vw,15rem)]">Shop</h1>
        </Reveal>
        <Reveal delay={120} className="mt-8 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-bone/70">
            Limited runs. When it's gone, it's gone — list members get first access to every drop.
          </p>
          <div className="flex gap-2" role="tablist" aria-label="Filter products">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                onClick={() => setFilter(f.key)}
                className={`label h-10 rounded-full border px-4 transition-colors ${
                  filter === f.key ? "border-bone bg-bone text-ink" : "border-line text-bone/70 hover:border-bone/40 hover:text-bone"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>
      </header>

      <section className="container-x pb-24 md:pb-36" aria-live="polite">
        <p className="label mb-8 text-ash">
          {products.length} {products.length === 1 ? "item" : "items"}
        </p>
        {products.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 100}>
                <ProductCard product={p} priority={i < 3} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border-y border-line py-24 text-center">
            <p className="display mb-4 text-5xl">Nothing here yet</p>
            <p className="mb-8 text-ash">The next drop is coming. Be first in line.</p>
            <Link to="/join" className="btn btn-ember">Get notified</Link>
          </div>
        )}
      </section>

      <Marquee
        items={["Official merchandise", "Limited runs", "Members get early access"]}
        className="label border-y border-line py-5 text-bone/60"
        duration={40}
      />
    </>
  );
};
