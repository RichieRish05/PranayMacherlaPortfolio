# Pranay Macherla — Modeling Portfolio

A static portfolio site for model Pranay Macherla, laid out as a single-page **comp card** (the one-sheet models send to agencies): a big uppercase name, a headshot card with stats, a tall full-length shot, then rows of framed photos. Its whole job is to present the photos well: fast, quiet, and out of the way of the images. No backend, no CMS, no client-side app.

## Principles

- **The photos are the product.** UI chrome is minimal and neutral. If a design choice draws attention away from an image, drop it.
- **Static only.** Everything is built ahead of time into HTML, CSS and optimized images. No server runtime, no API calls at page load.
- **Near-zero JavaScript.** Ship none by default. Add a small, isolated script only when there's no reasonable HTML/CSS option (e.g. a lightbox), and never pull in a UI framework for it.
- **Fast on a phone.** Agents and casting directors will mostly open this on mobile. Watch the LCP image, total page weight and layout shift.

## Stack

- **Astro 7** with `output: 'static'`. Pages and components are `.astro` files. Astro 7 is newer than most training data, so check `node_modules/astro` types or https://docs.astro.build before relying on remembered APIs.
- **Astro image pipeline** (`astro:assets`) generates responsive AVIF/WebP/JPEG variants at build time. The default image `layout` is `constrained` (set in `astro.config.mjs`).
- **Plain CSS** with custom properties for design tokens. No Tailwind, no CSS-in-JS.
- **Content collections** (`src/content.config.ts`, Zod 4 via `astro/zod`): `profile` (name, bio, stats, contact) and `compcard` (which photo goes where). Both are single YAML files.
- **Hosting:** Vercel, static output only (no adapter, no serverless functions). Pushing to `main` deploys production, and PRs get preview URLs.
- **Node** ≥ 22.23.4 (from `package.json` `engines`).

## Layout

```
src/
  assets/photos/          # digitals/ (headshot-shoot photos) and projects/ (modeling work), named by what is in them
  components/             # CompCard (the whole sheet), Photo (framed <Picture>), StatsList (under the headshot), ContactLine
  content/profile.yaml    # name, bio, stats, agency, contact
  content/compcard.yaml   # headshot, feature photo, and titled sections of photo rows
  content.config.ts       # collection schemas
  layouts/BaseLayout.astro
  pages/                  # index (the comp card), 404
  styles/                 # tokens.css (the only place raw values live), global.css
vercel.json               # cache headers, URL style, redirects
```

## Commands

```
npm run dev       # local dev server (or `npx astro dev --background`; stop with `npx astro dev stop`)
npm run check     # type-check .astro/.ts files
npm run build     # static build into dist/ (also validates all content against the schemas)
npm run preview   # serve dist/ locally (Astro 7 backgrounds it; stop with `npx astro preview stop`)
```

There's no deploy command. Vercel builds and deploys on push. Run `npm run check && npm run build` before calling a change done.

## Content

- Personal details (measurements, agency, location, contact) go in `src/content/profile.yaml`, never hardcoded in components. Don't make up or guess values. Leave a field out (it simply won't render) or leave a commented `TODO`.
- Changing photos: edit `src/content/compcard.yaml`. Photos below the top are grouped into titled `sections` (Digitals = headshot-shoot photos, Sample Projects = modeling work). Each entry in a section's `rows` is one row, and its length sets the column count on desktop (3 and 4 now). Every photo needs `alt` text.
- Layout: on desktop the page is the comp-card grid. Below 40rem everything stacks into one column, so each photo is full width. Keep that behavior.
- The site is in color. Don't add grayscale filters.

## Detailed rules

Topic-specific rules live in `.claude/rules/`:

- `components.md`: how components are written and composed
- `design-tokens.md`: colors, type, spacing, motion
- `cdn.md`: Vercel hosting, images, caching, routing
