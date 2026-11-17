import { useState } from "react";
import { Link } from "react-router";
import { Reveal } from "./Reveal";
import { FiArrowUpRight } from "./Icons";

const toLocalDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export function TourList({ shows }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sorted = [...shows].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((s) => toLocalDate(s.date) >= today);
  const past = sorted.filter((s) => toLocalDate(s.date) < today).reverse();
  const [showPast, setShowPast] = useState(false);

  return (
    <div>
      {upcoming.length === 0 ? (
        <p className="border-b border-line py-10 text-lg text-ash">No shows announced right now. Join the list to hear first.</p>
      ) : (
        <ul>
          {upcoming.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 80}>
              <ShowRow show={s} />
            </Reveal>
          ))}
        </ul>
      )}

      {past.length > 0 && (
        <div className="mt-10">
          <button
            onClick={() => setShowPast((v) => !v)}
            aria-expanded={showPast}
            className="label text-ash transition-colors hover:text-bone"
          >
            {showPast ? "Hide" : "Show"} past dates ({past.length}) {showPast ? "−" : "+"}
          </button>
          {showPast && (
            <ul className="mt-4 opacity-50">
              {past.map((s) => (
                <li key={s.id}><ShowRow show={s} past /></li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function ShowRow({ show, past = false }) {
  const d = toLocalDate(show.date);
  const month = d.toLocaleString("en-US", { month: "short" });
  const day = String(d.getDate()).padStart(2, "0");
  const weekday = d.toLocaleString("en-US", { weekday: "short" });

  return (
    <div className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-6 transition-colors md:grid-cols-[9rem_1.3fr_1fr_auto] md:gap-x-8 md:py-8 md:hover:bg-bone/[0.03]">
      <div className="row-span-2 flex items-baseline gap-2 md:row-span-1">
        <span className="display text-5xl md:text-6xl">{day}</span>
        <span className="label flex flex-col leading-tight text-ash">
          <span>{month}</span>
          <span>{weekday}</span>
        </span>
      </div>
      <div>
        <p className="display text-2xl md:text-4xl">{show.city}</p>
      </div>
      <div className="col-start-2 md:col-start-auto">
        <p className="text-bone/85">{show.venue}</p>
        {show.note && <p className="text-sm text-ash">{show.note}</p>}
      </div>
      <div className="col-start-3 row-span-2 row-start-1 md:col-start-auto md:row-span-1 md:row-start-auto">
        {past ? (
          <span className="label text-ash">Played</span>
        ) : !show.tickets ? (
          <Link
            to="/join"
            className="btn btn-ghost h-11 px-4 md:px-6 group-hover:border-ember group-hover:bg-ember group-hover:text-ink"
            aria-label={`Get notified when tickets for ${show.city} go on sale`}
          >
            <span className="hidden sm:inline">Notify me</span>
            <FiArrowUpRight className="text-base sm:hidden" />
          </Link>
        ) : (
          <a
            href={show.tickets}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost h-11 px-4 md:px-6 group-hover:border-ember group-hover:bg-ember group-hover:text-ink"
            aria-label={`Tickets for ${show.city}, ${month} ${day}`}
          >
            <span className="hidden sm:inline">Tickets</span>
            <FiArrowUpRight className="text-base" />
          </a>
        )}
      </div>
    </div>
  );
}
