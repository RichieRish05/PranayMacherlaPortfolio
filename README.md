# Pranay Macherla — Portfolio

A single-page model comp card, built with [Astro](https://astro.build) and deployed on Vercel.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check
npm run build    # production build into dist/
```

## Update details

Edit `src/content/profile.yaml`: name, the interests line under the name, stats and contact. Fields you leave out aren't shown on the site.

## Change photos

1. Put the photo in `src/assets/photos/` (JPEG, location data stripped).
2. Reference it in `src/content/compcard.yaml`:
   - `headshot`: the photo in the white card with the stats
   - `feature`: the tall photo beside it
   - `rows`: one list per row (3 and 4 photos now), each photo with `src` and `alt`
3. `npm run build`. It fails with a clear message if anything is missing (e.g. alt text).

On phones every photo stacks full width, in the order headshot, feature, then each row.

## Deploy

Push to `main`. Vercel builds and deploys automatically, and pull requests get preview URLs.
