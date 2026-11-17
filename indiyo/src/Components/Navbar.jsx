import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { openCart, selectCartCount } from "../redux/cartSlice";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { NAV_ITEMS, STREAMING } from "../data/site";
import { BrandIcon, FiShoppingBag } from "./Icons";

/** Resolves "/#section" links: navigates home, then scrolls to the anchor. */
function useHashScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    // wait a frame so the home page has mounted
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
    return () => clearTimeout(t);
  }, [pathname, hash]);
}

export function Navbar() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useHashScroll();
  useLockBodyScroll(menuOpen, closeMenu);

  // Solid background after scrolling; hide on scroll down, reveal on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  const isActive = (to) => (to.startsWith("/#") ? false : pathname.startsWith(to));

  return (
    <>
      <a href="#main" className="label sr-only z-[80] bg-ember px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>

      <header
        className={`pt-safe fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
          hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        } ${solid && !menuOpen ? "border-b border-line bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"}`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="display text-[1.75rem] leading-none tracking-wide md:text-3xl" aria-label="INDIYO — home">
            Indiyo
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={isActive(item.to) ? "page" : undefined}
                    className={`label link-line pb-1 transition-colors hover:text-bone ${
                      isActive(item.to) ? "text-bone" : "text-bone/65"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <button
              type="button"
              onClick={() => dispatch(openCart())}
              className="label relative flex h-11 items-center gap-2 rounded-full px-3 text-bone/80 transition-colors hover:text-bone"
              aria-label={`Open bag, ${count} item${count === 1 ? "" : "s"}`}
            >
              <FiShoppingBag className="text-lg" />
              <span className="hidden sm:inline">Bag</span>
              <span
                className={`grid min-w-5 place-items-center rounded-full px-1.5 text-[10px] leading-5 tracking-normal ${
                  count ? "bg-ember text-ink" : "bg-bone/10 text-bone/60"
                }`}
              >
                {count}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="relative grid size-11 place-items-center md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${menuOpen ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${menuOpen ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-[opacity,visibility] duration-500 md:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center pt-16">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.label} className="overflow-hidden">
                <Link
                  to={item.to}
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`display flex items-baseline gap-4 py-1 text-[17vw] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${
                    menuOpen ? "translate-y-0" : "translate-y-full"
                  } ${isActive(item.to) ? "text-ember" : ""}`}
                  style={{ transitionDelay: menuOpen ? `${80 + i * 60}ms` : "0ms" }}
                >
                  <span className="label text-ash">0{i + 1}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container-x flex items-center justify-between border-t border-line py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <span className="label text-ash">Listen</span>
          <div className="flex gap-5">
            {STREAMING.map((s) => (
              <a key={s.key} href={s.url} target="_blank" rel="noreferrer" aria-label={`INDIYO on ${s.name}`} tabIndex={menuOpen ? 0 : -1} className="text-xl text-bone/70 hover:text-ember">
                <BrandIcon name={s.key} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
