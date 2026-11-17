import { Link, useLocation } from "react-router";
import { CONTACTS, NAV_ITEMS, STREAMING } from "../data/site";
import { NewsletterForm } from "./NewsletterForm";
import { BrandIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  // Home and Join already have a sign-up block — don't repeat it here.
  const showSignup = pathname !== "/" && pathname !== "/join";
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink pt-16 pb-24 md:pt-28 md:pb-0">
      <div className="container-x">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            {showSignup ? (
              <>
                <p className="label mb-4 text-ember">The list</p>
                <h3 className="display mb-8 max-w-lg text-5xl md:text-6xl">Hear it before everyone else.</h3>
                <NewsletterForm compact />
              </>
            ) : (
              <>
                <p className="label mb-4 text-ember">Listen everywhere</p>
                <h3 className="display mb-8 max-w-lg text-5xl md:text-6xl">Indiyo on repeat.</h3>
                <div className="grid max-w-md grid-cols-2 gap-2.5">
                  {STREAMING.map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-14 items-center gap-3 rounded-xl border border-line px-4 text-sm transition-colors hover:border-ember hover:text-ember"
                    >
                      <BrandIcon name={s.key} className="text-lg" />
                      {s.name}
                    </a>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-6 md:pl-10">
            <FooterCol title="Site">
              {NAV_ITEMS.map((n) => (
                <li key={n.label}>
                  <Link to={n.to} className="link-line hover:text-bone">{n.label}</Link>
                </li>
              ))}
            </FooterCol>
            <FooterCol title="Listen">
              {STREAMING.map((s) => (
                <li key={s.key}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="link-line hover:text-bone">{s.name}</a>
                </li>
              ))}
            </FooterCol>
            <FooterCol title="Contact">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a href={`mailto:${c.email}`} className="link-line hover:text-bone">{c.label}</a>
                </li>
              ))}
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-line py-6 md:flex-row md:items-center md:justify-between">
          <p className="label text-bone/40">© {year} Indiyo. All rights reserved.</p>
          <div className="flex gap-6">
            {STREAMING.map((s) => (
              <a key={s.key} href={s.url} target="_blank" rel="noreferrer" aria-label={`INDIYO on ${s.name}`} className="text-lg text-bone/60 transition-colors hover:text-ember">
                <BrandIcon name={s.key} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <div aria-hidden="true" className="display pointer-events-none -mb-[0.18em] select-none text-center text-[27vw] leading-[0.8] text-bone/[0.05]">
        Indiyo
      </div>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <p className="label mb-5 text-ash">{title}</p>
      <ul className="space-y-3 text-[0.95rem] text-bone/75">{children}</ul>
    </div>
  );
}
