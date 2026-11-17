import { usePageMeta } from "../hooks/usePageMeta";
import { NewsletterForm } from "../Components/NewsletterForm";
import { Reveal } from "../Components/Reveal";

const PERKS = [
  ["Pre-sale codes", "Tickets before the general on-sale."],
  ["First drops", "Store access ahead of the public."],
  ["Unreleased", "Snippets and demos you won't hear anywhere else."],
];

export const SignUp = () => {
  usePageMeta("Join the list", "Get pre-sale codes, first access to drops and unreleased music from INDIYO.");

  return (
    <section className="grid min-h-[100svh] lg:grid-cols-2">
      {/* Image side */}
      <div className="relative min-h-[55svh] overflow-hidden lg:min-h-full">
        <img
          src="/img/city-night-1200.webp"
          alt="INDIYO against a city skyline at night"
          className="hero-img absolute inset-0 size-full object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/40 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink" />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-10 lg:hidden">
          <h1 className="display text-[18vw] leading-[0.82]">Join<br />the list</h1>
        </div>
      </div>

      {/* Form side */}
      <div className="flex items-center px-4 py-16 md:px-10 lg:px-16 lg:pt-32 xl:px-24">
        <div className="w-full max-w-lg">
          <Reveal>
            <p className="label mb-5 text-ember">Members only</p>
            <h1 className="display mb-6 hidden text-[clamp(4rem,7vw,7.5rem)] lg:block">Join<br />the list</h1>
            <p className="mb-10 text-lg text-bone/70">
              One list. Everything first. No noise — just the moments that matter.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="snap-row mb-12 gap-2.5 sm:grid sm:grid-cols-3 sm:gap-px sm:overflow-hidden sm:rounded-lg sm:border sm:border-line sm:bg-line">
              {PERKS.map(([title, body], i) => (
                <li key={title} className="w-[62%] rounded-lg border border-line bg-ink p-5 sm:w-auto sm:rounded-none sm:border-0">
                  <p className="label mb-2 text-ash">0{i + 1}</p>
                  <p className="mb-1 font-medium">{title}</p>
                  <p className="text-sm leading-snug text-ash">{body}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <NewsletterForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
