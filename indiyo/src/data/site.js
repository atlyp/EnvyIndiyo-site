/**
 * Single source of truth for site content.
 * Every outbound link on the site points to a verified place to hear INDIYO.
 */

export const ARTIST = "INDIYO";

export const NAV_ITEMS = [
  { label: "Music", to: "/#music" },
  { label: "Tour", to: "/#tour" },
  { label: "Shop", to: "/shop" },
  { label: "Archive", to: "/archive" },
  { label: "Join", to: "/join" },
];

/**
 * Where to listen — artist pages where the platform has one.
 * (No Spotify / YouTube / SoundCloud artist page could be verified yet;
 * add them here when they exist and they'll appear everywhere.)
 */
export const STREAMING = [
  { name: "Apple Music", key: "apple", url: "https://music.apple.com/us/artist/indiyo/6779802953" },
  { name: "TIDAL", key: "tidal", url: "https://tidal.com/browse/artist/8658893" },
  { name: "Amazon Music", key: "amazon", url: "https://music.amazon.com/albums/B0H532DWC2" },
  { name: "Pandora", key: "pandora", url: "https://www.pandora.com/artist/indiyo/ARt7kkqhgwjpJq9" },
];

/** Primary "Listen now" destination used by hero / CTA buttons. */
export const PRIMARY_LISTEN = STREAMING[0];

/** Placeholder addresses — replace with real team contacts. */
export const CONTACTS = [
  { label: "Management", email: "management@example.com" },
  { label: "Booking", email: "booking@example.com" },
  { label: "Press", email: "press@example.com" },
];

/** Discography, newest first. Sourced from Apple Music. */
export const RELEASES = [
  {
    id: "mi-chico-remix",
    title: "Mi Chico Remix (Mi Chica)",
    type: "Single",
    date: "2026-07-10",
    cover: "/img/mi-chico-cover-1600.webp",
    coverSmall: "/img/mi-chico-cover-800.webp",
    links: {
      apple: "https://music.apple.com/us/album/indiyo-mi-chico-remix-mi-chica-single/6788712180",
      tidal: "https://listen.tidal.com/track/541241206",
      amazon: "https://music.amazon.com/albums/B0H8358Y7R",
    },
  },
  {
    id: "too-hot",
    title: "Too Hot",
    type: "Single",
    date: "2026-06-19",
    cover: "/img/too-hot-cover-1600.webp",
    coverSmall: "/img/too-hot-cover-800.webp",
    links: {
      apple: "https://music.apple.com/us/album/too-hot-single/6779803254",
      tidal: "https://listen.tidal.com/track/533137178",
      amazon: "https://music.amazon.com/albums/B0H532DWC2",
      pandora: "https://www.pandora.com/artist/indiyo/too-hot/ALrVbPP6p34zr99",
    },
  },
];

/** The release featured in the hero and Music section. */
export const FEATURED_RELEASE = {
  ...RELEASES.find((r) => r.id === "too-hot"),
  blurb: "Late-night heat and slow-burn bounce. Out now everywhere you listen.",
};

/**
 * Tour dates. `tickets` is null until a real ticket link exists — the row
 * then shows a "Notify me" button that goes to the mailing list instead.
 */
export const TOUR = [
  { id: "bk-2026-09-16", city: "Brooklyn, NY", venue: "Elsewhere", date: "2026-09-16", note: "Doors 8:00 PM", tickets: null },
  { id: "chi-2026-10-09", city: "Chicago, IL", venue: "The Empty Bottle", date: "2026-10-09", note: "Early set + vinyl lounge", tickets: null },
  { id: "la-2026-12-21", city: "Los Angeles, CA", venue: "The Fonda", date: "2026-12-21", note: "Featuring a live string section", tickets: null },
];

/**
 * Archive photography + project artwork. `w`/`h` keep layout stable while
 * loading. The two "vault" photos are intentionally NOT here — they're used
 * once, as the Archive page doors.
 */
export const PHOTOS = [
  { src: "/img/portrait-bw-1000.webp", full: "/img/portrait-bw-2000.webp", alt: "INDIYO in black and white, profile in front of an apartment block", w: 1000, h: 1047 },
  { src: "/img/mi-chico-cover-800.webp", full: "/img/mi-chico-cover-1600.webp", alt: "Mi Chico Remix (Mi Chica) single artwork", w: 800, h: 800, cover: "mi-chico-remix" },
  { src: "/img/city-night-800.webp", full: "/img/city-night-1200.webp", alt: "INDIYO in a green knit sweater against a city skyline at night", w: 800, h: 1067 },
  { src: "/img/sunset-800.webp", full: "/img/sunset-1600.webp", alt: "INDIYO standing in an open field at dusk", w: 800, h: 800 },
  { src: "/img/too-hot-cover-800.webp", full: "/img/too-hot-cover-1600.webp", alt: "Too Hot single artwork", w: 800, h: 800, cover: "too-hot" },
  { src: "/img/racing-jacket-800.webp", full: "/img/racing-jacket-1000.webp", alt: "INDIYO in a vintage racing jacket", w: 800, h: 800 },
  { src: "/img/braids-800.webp", full: "/img/braids-1200.webp", alt: "INDIYO getting braids done on a white couch", w: 800, h: 800 },
];

export const COUNTRIES = [
  ["US", "United States"],
  ["CA", "Canada"],
  ["GB", "United Kingdom"],
  ["AU", "Australia"],
  ["DE", "Germany"],
  ["FR", "France"],
  ["NL", "Netherlands"],
  ["JM", "Jamaica"],
  ["NG", "Nigeria"],
  ["ZA", "South Africa"],
  ["BR", "Brazil"],
  ["JP", "Japan"],
  ["OTHER", "Other"],
];
