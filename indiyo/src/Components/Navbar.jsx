import { useState, useRef, useEffect, useCallback } from "react";
import { GiMusicalScore, GiShoppingBag } from "react-icons/gi";
import { CiHome } from "react-icons/ci";

import { MdAccountTree } from "react-icons/md";
import { useNavigate, useLocation } from "react-router";

/**
 * LiquidGlassNavbar
 * A self-contained Apple-style "liquid glass" navigation bar with:
 *  - an animated pill that slides behind the active nav button
 *  - an interactive glare that follows the mouse
 *  - a light/dark theme toggle
 *
 * No external CSS file needed — styles are injected via a <style> tag
 * scoped with the .liquid-glass-scope wrapper class.
 */
export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // --- NAV ITEM DATA ---------------------------------------------------
  // Each item pairs a label with its icon. Mapped over below to render buttons.
  const navItems = [
    {
      label: "Home",
      icon: <CiHome />,
      path: "/",
    },
    {
      label: "Shop",
      icon: <GiShoppingBag className="text-2xl" />,
      path: "/shopping",
    },
    {
      label: "Archive",
      icon: <GiMusicalScore className="text-2xl " />,
      path: "/archive",
    },
    {
      label: "Sign up",
      icon: <MdAccountTree className="text-2xl" />,
      path: "/signup",
    },
  ];

  // Get active index from current location path
  const getActiveIndexFromPath = (path) => {
    const item = navItems.findIndex((item) => item.path === path);
    return item !== -1 ? item : 0;
  };

  // --- STATE ---------------------------------------------------------
  const [theme, setTheme] = useState("light"); // "light" | "dark" — drives the [data-theme] CSS variables
  const [activeIndex, setActiveIndex] = useState(getActiveIndexFromPath(location.pathname)); // which nav button is currently selected
  const [pillStyle, setPillStyle] = useState({
    width: 0,
    transform: "translateX(0px)",
  }); // size/position of the sliding pill
  const [pillTransition, setPillTransition] = useState("none"); // toggled on/off so the pill can "jump" instantly (no animation) on first paint/resize

  // --- REFS ------------------------------------------------------------
  const navRef = useRef(null); // the <nav> element, used to calculate mouse position for the glare
  const glareRef = useRef(null); // the glare <div>, updated directly via CSS vars (bypasses React state for perf)
  const btnRefs = useRef([]); // array of button DOM nodes, used to measure width/offset for the pill

  // --- PILL POSITIONING -------------------------------------------------
  // Measures the target button's width/offsetLeft and moves the pill there.
  // `smooth = false` is used for the very first paint and on window resize,
  // so the pill snaps into place instead of visibly sliding from (0,0).
  const updatePill = useCallback((index, smooth = true) => {
    const btn = btnRefs.current[index];
    if (!btn) return;

    setPillTransition(
      smooth
        ? "transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1), width 0.5s cubic-bezier(0.34, 1.2, 0.64, 1), background 0.5s ease, box-shadow 0.5s ease"
        : "none",
    );

    setPillStyle({
      width: `${btn.offsetWidth}px`,
      transform: `translateX(${btn.offsetLeft}px)`,
    });
  }, []);

  // On mount: wait a tick for layout to settle, then snap the pill under
  // the initially-active button (no animation, since there's nothing to animate from).
  useEffect(() => {
    const id = setTimeout(() => updatePill(activeIndex, false), 50);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync active index with location changes (navigation or refresh)
  useEffect(() => {
    const newIndex = getActiveIndexFromPath(location.pathname);
    setActiveIndex(newIndex);
    const id = setTimeout(() => updatePill(newIndex, true), 50);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // When the theme changes, font-weight/rendering can subtly shift button
  // widths, so re-measure and animate the pill to its (possibly new) position.
  useEffect(() => {
    const id = setTimeout(() => updatePill(activeIndex, true), 100);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  // On window resize, re-snap the pill instantly (no animation) to avoid a
  // laggy/rubber-banding pill while the user is actively dragging the window.
  useEffect(() => {
    const handleResize = () => updatePill(activeIndex, false);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex, updatePill]);

  // --- EVENT HANDLERS ----------------------------------------------------

  // Fired when a nav button is clicked: marks it active and slides the pill to it.
  const handleSelect = (index) => {
    setActiveIndex(index);
    updatePill(index, true);
  };

  // Flips between light and dark theme.
  const handleThemeToggle = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Tracks the mouse position over the nav and feeds it into CSS variables
  // (--x, --y) that position the radial-gradient "glare" in the stylesheet.
  // Done via direct DOM/style mutation (not React state) since this fires on
  // every mousemove and would otherwise cause excessive re-renders.
  const handleMouseMove = (e) => {
    const nav = navRef.current;
    const glare = glareRef.current;
    if (!nav || !glare) return;
    const rect = nav.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glare.style.setProperty("--x", `${x}px`);
    glare.style.setProperty("--y", `${y}px`);
  };

  // --- RENDER --------------------------------------------------------
  return (
    // Root wrapper: carries the current theme as a data attribute so the
    // scoped CSS below can swap color variables between light/dark.
    <div className="liquid-glass-scope" data-theme={theme}>
      {/* Component-scoped stylesheet, injected once per render */}
      <style>{css}</style>

      {/* Decorative animated background: three blurred, floating color blobs
          that give the glass something colorful to refract/blur behind it */}
      <div className="bg-mesh">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* The glass navbar itself, pinned to the top-right corner */}
      <nav className="liquid-nav" ref={navRef} onMouseMove={handleMouseMove}>
        {/* Invisible-until-hover radial glare that follows the cursor */}
        <div className="liquid-glare-container">
          <div className="liquid-glare" ref={glareRef}></div>
        </div>

        {/* The row of nav buttons plus the sliding highlight pill behind them */}
        <div className="nav-items">
          <div
            className="active-pill"
            style={{ ...pillStyle, transition: pillTransition }}
          ></div>

          {navItems.map((item, index) => {
            return (
              <button
                key={item.label}
                ref={(el) => (btnRefs.current[index] = el)} // store DOM node so updatePill can measure it
                className={`nav-btn${index === activeIndex ? " active" : ""}`}
                onClick={() => {
                  navigate(item.path);
                  handleSelect(index);
                }}
              >
                <div className="btn-content">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Vertical divider separating nav buttons from the theme toggle */}
        <div className="divider"></div>

        {/* Theme toggle button: crossfades/rotates between a sun and moon icon */}
        <button
          className="theme-btn"
          aria-label="Dark Mode Toggle"
          onClick={handleThemeToggle}
        >
          <div className="theme-icon-wrapper">
            <svg
              className="sun"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <svg
              className="moon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </div>
        </button>
      </nav>
    </div>
  );
}

// =====================================================================
// STYLES
// Injected via <style>{css}</style> above. Scoped under .liquid-glass-scope
// so it can't leak into (or be clobbered by) the rest of the host app.
// =====================================================================
const css = `
/* -------------------------------------------------------------------
   1. THEME VARIABLES (light mode / default)
   Defines the color palette for the background blobs and the glass
   itself. Dark mode overrides these same variable names below.
   ------------------------------------------------------------------- */
.liquid-glass-scope {
    /* Background & ambient light blobs */
    --bg-color: #e5e5ea;
    --blob-1: #ff2a5f;
    --blob-2: #007aff;
    --blob-3: #ff9500;
    --blob-opacity: 0.7;

    /* Liquid glass surface - light mode */
    --glass-bg: rgba(255, 255, 255, 0.15);
    --glass-border: rgba(255, 255, 255, 0.4);
    --glass-shadow: rgba(0, 0, 0, 0.1);
    --glass-highlight: rgba(255, 255, 255, 0.8); /* top inner light edge */
    --glass-caustic: rgba(255, 255, 255, 0.4);   /* bottom inner light refraction */
    --reflection-start: rgba(255, 255, 255, 0.6); /* top "wet" reflection gradient start */
    --reflection-end: rgba(255, 255, 255, 0.0);
    --glare-color: rgba(255, 255, 255, 0.5);      /* color of the mouse-follow glare */

    /* Sliding pill & icon colors */
    --pill-bg: rgba(255, 255, 255, 0.7);
    --pill-shadow: 0 4px 12px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05), inset 0 1px 1px rgba(255,255,255,0.8);
    --icon-color: rgba(0, 0, 0, 0.5);     /* inactive icon/text color */
    --icon-active: rgba(0, 0, 0, 0.95);   /* active icon/text color */
    --divider: rgba(0, 0, 0, 0.15);

    /* Layout: this wrapper no longer forces full-viewport height — it only
       takes up as much space as its own content (which is none, since the
       nav and background are both fixed/out of flow below). This means you
       can drop other elements right after <Navbar /> and they'll sit
       wherever they naturally fall, not pinned to the bottom of the screen. */
    position: relative;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
}

/* -------------------------------------------------------------------
   1b. DARK MODE OVERRIDES
   Same variable names as above, swapped in when data-theme="dark".
   ------------------------------------------------------------------- */
.liquid-glass-scope[data-theme="dark"] {
    --bg-color: #000000;
    --blob-1: #bf5af2;
    --blob-2: #0a84ff;
    --blob-3: #ff375f;
    --blob-opacity: 0.5;

    --glass-bg: rgba(30, 30, 35, 0.45);
    --glass-border: rgba(255, 255, 255, 0.15);
    --glass-shadow: rgba(0, 0, 0, 0.8);
    --glass-highlight: rgba(255, 255, 255, 0.25);
    --glass-caustic: rgba(255, 255, 255, 0.05);
    --reflection-start: rgba(255, 255, 255, 0.15);
    --reflection-end: rgba(255, 255, 255, 0.0);
    --glare-color: rgba(255, 255, 255, 0.15);

    --pill-bg: rgba(60, 60, 65, 0.8);
    --pill-shadow: 0 4px 12px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.2);
    --icon-color: rgba(255, 255, 255, 0.5);
    --icon-active: #ffffff;
    --divider: rgba(255, 255, 255, 0.15);
}

/* Basic reset, scoped to this component only (won't affect the host page) */
.liquid-glass-scope * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

/* -------------------------------------------------------------------
   2. BACKGROUND MESH
   Full-bleed colored background behind the glass — without something
   colorful back here, the frosted-glass blur effect has nothing to show.
   ------------------------------------------------------------------- */
.liquid-glass-scope .bg-mesh {
    position: fixed; /* fixed to the viewport, independent of the wrapper's own (now collapsed) height */
    inset: 0;
    z-index: -1; /* sits behind everything, including the nav and page content */
    background: var(--bg-color);
    transition: background 0.8s ease; /* smooth fade when toggling theme */
    overflow: hidden;
}

/* A single blurred, floating color blob (three of these are layered) */
.liquid-glass-scope .blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px); /* heavy blur turns the circle into a soft glow */
    opacity: var(--blob-opacity);
    animation: liquid-glass-float 20s infinite alternate cubic-bezier(0.45, 0.05, 0.55, 0.95);
    will-change: transform; /* hints the browser to optimize this animation */
    transition: background 0.8s ease, opacity 0.8s ease;
}

/* Size/position/color/timing for each individual blob */
.liquid-glass-scope .blob-1 { width: 50vw; height: 50vw; top: -10%; left: -10%; background: var(--blob-1); animation-delay: 0s; }
.liquid-glass-scope .blob-2 { width: 45vw; height: 45vw; bottom: -10%; right: -10%; background: var(--blob-2); animation-delay: -5s; }
.liquid-glass-scope .blob-3 { width: 35vw; height: 35vw; top: 30%; left: 40%; background: var(--blob-3); animation-delay: -10s; }

/* Slow drifting/scaling/rotating motion used by all three blobs
   (negative animation-delays above stagger them so they don't move in sync) */
@keyframes liquid-glass-float {
    0% { transform: translate(0, 0) scale(1) rotate(0deg); }
    33% { transform: translate(5%, 10%) scale(1.05) rotate(5deg); }
    66% { transform: translate(-5%, 5%) scale(0.95) rotate(-5deg); }
    100% { transform: translate(0, -10%) scale(1.1) rotate(0deg); }
}

/* -------------------------------------------------------------------
   3. THE LIQUID GLASS NAV CONTAINER
   The frosted pill-shaped bar itself: positioned in the top-right
   corner, blurred backdrop, and a layered box-shadow that fakes
   glass thickness (outer drop shadow + inner highlight/caustic rim).
   ------------------------------------------------------------------- */
.liquid-glass-scope .liquid-nav {
    position: fixed; /* stays glued to the viewport corner regardless of page scroll */
    top: 24px;
    right: 24px;
    display: flex;
    align-items: center;
    padding: 8px;
    border-radius: 99px; /* fully rounded / pill shape */

    background: var(--glass-bg);
    backdrop-filter: blur(50px) saturate(200%);        /* the actual "frosted glass" blur */
    -webkit-backdrop-filter: blur(50px) saturate(200%); /* Safari support */

    box-shadow:
        0 40px 80px -20px var(--glass-shadow),               /* soft far drop shadow (depth) */
        0 10px 30px -10px var(--glass-shadow),               /* tighter near drop shadow */
        inset 0 2px 3px -1px var(--glass-highlight),         /* bright inner edge, top */
        inset 0 -2px 4px -1px var(--glass-caustic),          /* dim inner edge, bottom */
        inset 0 0 0 1px var(--glass-border);                 /* thin outer glass rim */

    transition: all 0.5s ease; /* smooth theme-color transitions */
    z-index: 10;
}

/* The curved highlight band across the top of the glass — mimics wet/glossy
   reflection by fading a white gradient inside the pill's upper half */
.liquid-glass-scope .liquid-nav::before {
    content: '';
    position: absolute;
    top: 1px; left: 1px; right: 1px; height: 46%;
    border-radius: 99px 99px 24px 24px / 99px 99px 12px 12px; /* teardrop-style curve at the edges */
    background: linear-gradient(180deg, var(--reflection-start) 0%, var(--reflection-end) 100%);
    pointer-events: none; /* purely visual, don't intercept clicks */
    z-index: 6;
    transition: background 0.5s ease;
}

/* Clipping container for the mouse-follow glare (keeps it inside the pill shape) */
.liquid-glass-scope .liquid-glare-container {
    position: absolute;
    inset: 0;
    border-radius: 99px;
    overflow: hidden;
    pointer-events: none;
    z-index: 5;
}

/* The actual glare: a soft radial spotlight positioned via --x/--y CSS vars,
   which handleMouseMove() updates on every mouse movement over the nav */
.liquid-glass-scope .liquid-glare {
    position: absolute;
    inset: 0;
    opacity: 0; /* hidden until hover */
    transition: opacity 0.3s ease;
    background: radial-gradient(circle 90px at var(--x, 50%) var(--y, 50%), var(--glare-color) 0%, transparent 100%);
    mix-blend-mode: overlay; /* blends with the glass color beneath it */
}

/* Reveal the glare only while hovering the nav */
.liquid-glass-scope .liquid-nav:hover .liquid-glare {
    opacity: 1;
}

/* -------------------------------------------------------------------
   4. NAV BUTTONS & SLIDING PILL
   ------------------------------------------------------------------- */

/* Row container for the nav buttons + the pill that slides between them */
.liquid-glass-scope .nav-items {
    position: relative; /* establishes the coordinate space the pill's translateX() is relative to */
    display: flex;
    gap: 4px;
    z-index: 3;
}

/* The frosted highlight "pill" that slides under whichever button is active.
   Its width/transform are set inline from React state (pillStyle), driven
   by updatePill() measuring the active button's DOM size/position. */
.liquid-glass-scope .active-pill {
    position: absolute;
    top: 0; left: 0;
    height: 44px;
    background: var(--pill-bg);
    border-radius: 99px;
    box-shadow: var(--pill-shadow);
    z-index: 1; /* behind the button label/icon, above the glass background */
}

/* Individual nav button */
.liquid-glass-scope .nav-btn {
    position: relative;
    background: transparent; /* the pill behind it provides the visible "selected" background */
    border: none;
    padding: 0 20px;
    height: 44px; /* must match .active-pill's height exactly for proper alignment */
    border-radius: 99px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    color: var(--icon-color);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent; /* removes mobile Safari's gray tap flash */
    transition: color 0.3s ease;
    outline: none;
    z-index: 2; /* sits above the pill so its label stays readable */
}

/* Icon + label wrapper inside each button — separated from .nav-btn so the
   "pressed" scale animation can apply here without affecting hit-testing */
.liquid-glass-scope .btn-content {
    display: flex;
    align-items: center;
    gap: 8px;
    pointer-events: none; /* clicks pass through to the parent <button> */
    transition: transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Physical "press" feedback: shrinks the icon+label slightly on click */
.liquid-glass-scope .nav-btn:active .btn-content {
    transform: scale(0.92);
}

/* Active button's text/icon color (the pill behind it provides the background) */
.liquid-glass-scope .nav-btn.active {
    color: var(--icon-active);
}

/* -------------------------------------------------------------------
   5. DIVIDER & THEME TOGGLE
   ------------------------------------------------------------------- */

/* Thin vertical line separating the nav buttons from the theme toggle */
.liquid-glass-scope .divider {
    width: 1px;
    height: 24px;
    background: var(--divider);
    margin: 0 4px;
    z-index: 3;
    transition: background 0.5s ease;
}

/* Circular button that toggles light/dark theme */
.liquid-glass-scope .theme-btn {
    position: relative;
    background: transparent;
    border: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    color: var(--icon-color);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    z-index: 3;
    outline: none;
    margin-left: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.3s ease;
}

/* Brighten the icon on hover/press for feedback */
.liquid-glass-scope .theme-btn:hover,
.liquid-glass-scope .theme-btn:active {
    color: var(--icon-active);
}

/* Wrapper that stacks the sun and moon icons on top of each other
   (both occupy the same spot; only one is visible at a time — see below) */
.liquid-glass-scope .theme-icon-wrapper {
    position: relative;
    width: 20px;
    height: 20px;
    pointer-events: none;
    transition: transform 0.2s cubic-bezier(0.32, 0.72, 0, 1);
}

/* Press feedback for the theme toggle button */
.liquid-glass-scope .theme-btn:active .theme-icon-wrapper {
    transform: scale(0.8);
}

/* Both icons share this base positioning; individual opacity/rotation
   below is what actually crossfades between them */
.liquid-glass-scope .theme-icon-wrapper svg {
    position: absolute;
    top: 0; left: 0;
    transition: transform 0.5s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.4s ease;
    stroke-width: 2.2;
}

/* Default (light mode) state: sun visible, moon hidden/rotated out of view */
.liquid-glass-scope .sun { opacity: 1; transform: rotate(0deg) scale(1); }
.liquid-glass-scope .moon { opacity: 0; transform: rotate(-90deg) scale(0); }

/* Dark mode swaps which icon is visible, animating a rotate + scale crossfade */
.liquid-glass-scope[data-theme="dark"] .sun { opacity: 0; transform: rotate(90deg) scale(0); }
.liquid-glass-scope[data-theme="dark"] .moon { opacity: 1; transform: rotate(0deg) scale(1); }

/* -------------------------------------------------------------------
   6. RESPONSIVE BREAKPOINTS
   The nav shrinks toward the edge and drops text labels on narrower
   screens, keeping the pill compact and touch-friendly while staying
   recognizable (icon-only) instead of wrapping or overflowing.
   ------------------------------------------------------------------- */

/* Tablet: pull the nav in a bit closer to the corner and tighten spacing */
@media (max-width: 768px) {
    .liquid-glass-scope .liquid-nav {
        top: 16px;
        right: 16px;
    }

    .liquid-glass-scope .nav-btn {
        padding: 0 14px;
    }
}

/* Phone: drop the text labels entirely so each button becomes a compact
   icon-only tap target — the pill still slides the same way underneath */
@media (max-width: 640px) {
    .liquid-glass-scope .liquid-nav {
        top: 12px;
        right: 12px;
        padding: 6px;
    }

    .liquid-glass-scope .nav-btn,
    .liquid-glass-scope .active-pill {
        height: 40px; /* slightly smaller pill/button to match the tighter layout */
    }

    .liquid-glass-scope .nav-btn {
        padding: 0 11px; /* keeps icon-only buttons roughly square/circular */
    }

    .liquid-glass-scope .btn-content span {
        display: none; /* hide the text label, icon remains as the sole indicator */
    }

    .liquid-glass-scope .btn-content {
        gap: 0; /* no gap needed once the label is gone */
    }

    .liquid-glass-scope .divider {
        height: 20px;
    }

    .liquid-glass-scope .theme-btn {
        width: 40px;
        height: 40px;
    }
}

/* Very small phones: shave a little more off the outer margin so the pill
   never crowds the edge of the screen on the narrowest devices */
@media (max-width: 380px) {
    .liquid-glass-scope .liquid-nav {
        top: 10px;
        right: 10px;
    }

    .liquid-glass-scope .nav-btn {
        padding: 0 9px;
    }
}
`;
