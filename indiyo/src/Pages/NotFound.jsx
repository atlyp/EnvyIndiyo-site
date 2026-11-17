import { Link } from "react-router";
import { usePageMeta } from "../hooks/usePageMeta";

export const NotFound = () => {
  usePageMeta("Not found");
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-4 text-center">
      <img src="/img/too-hot-cover-1600.webp" alt="" className="absolute inset-0 size-full object-cover opacity-25 blur-sm" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <div className="relative">
        <p className="label mb-6 text-ember">Error 404</p>
        <h1 className="display mb-6 text-[clamp(5rem,22vw,18rem)]">Lost?</h1>
        <p className="mx-auto mb-10 max-w-sm text-bone/70">This page doesn't exist — but the new single does.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">Back home</Link>
          <Link to="/#music" className="btn btn-ghost">Listen to Too Hot</Link>
        </div>
      </div>
    </section>
  );
};
