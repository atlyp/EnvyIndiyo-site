# INDIYO — Official Site

The official website for INDIYO: music, tour dates, store, photo archive and mailing list.

Built with React 19, Vite 8, Tailwind CSS 4, React Router 7, Redux Toolkit and Three.js.

## Run it locally

Requires Node 20.19 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build locally
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Streaming links, releases, tour dates, archive photos, contacts | `src/data/site.js` |
| Store products | `src/data/products.js` |
| Colors, fonts, buttons, animations (design tokens) | `src/index.css` |
| Pages | `src/Pages/` |
| Shared components | `src/Components/` |
| Web-optimized images served by the site | `public/img/` |
| Original full-resolution photos (not deployed) | `source-images/` |

Most content changes only touch `src/data/site.js` — add a release, a tour date or a
streaming platform there and it appears everywhere on the site.

### Adding a photo

1. Put the original in `source-images/`.
2. Export a ~800px-wide and a full-size `.webp` into `public/img/`.
3. Add an entry to `PHOTOS` in `src/data/site.js`.

## Pages

- `/` — hero, featured release, discography, tour, shop preview, archive preview, sign-up
- `/shop` — store with filters and a bag drawer
- `/archive` — opening-door intro, interactive 3D photo wall, photo grid with lightbox
- `/join` — mailing list sign-up
- Anything else — 404 page

## Deploying to Vercel

The app lives in the `indiyo/` folder of this repo, so:

1. Import the GitHub repo in Vercel.
2. Set **Root Directory** to `indiyo`.
3. Leave the rest as detected (Framework: Vite, Build: `npm run build`, Output: `dist`).

`vercel.json` handles client-side routing (so `/shop`, `/archive` etc. work on refresh)
and sets long-lived caching for built assets and images.

## Not wired up yet

- **Mailing list** — `onSubscribe()` in `src/Components/NewsletterForm.jsx` needs a
  provider (Mailchimp, Klaviyo, Laylo…).
- **Checkout** — the bag works, but the Checkout button in `src/Components/CartDrawer.jsx`
  needs Shopify or Stripe.
- **Contacts** — the management / booking / press emails in `src/data/site.js` are placeholders.
- **Tour tickets** — set `tickets` on a show in `src/data/site.js` to switch its button
  from "Notify me" to "Tickets".
- **Store images** — replace the placeholder product photos in `public/img/merch-*.webp`
  with official merch photography.
