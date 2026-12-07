---
paths:
  - "src/assets/**"
  - "astro.config.*"
  - "vercel.json"
  - "public/**"
---

# CDN & hosting rules

## Architecture

- Hosted on **Vercel** as a **fully static** Astro build (`output: 'static'`). Vercel detects Astro and runs `npm run build`, then serves `dist/` from its edge network.
- **No adapter, no serverless functions, no middleware.** Don't add `@astrojs/vercel` or SSR. If something seems to need a server, flag it instead of adding one.
- Deploys come from Git: pushing to `main` deploys production, and every other branch or PR gets a preview URL. There's no deploy script. Don't run `vercel` CLI deploys or `vercel --prod` unless asked, because that publishes the site.
- Project settings that live in code go in `vercel.json`. Don't depend on changes made in the dashboard that aren't recorded here.
- Never commit Vercel tokens, `.vercel/` or `.env*` files.

## Images

- Originals live in `src/assets/photos/`, high-quality JPEG with a long edge of ≤ 4000px. Strip GPS/EXIF location data before committing.
- Images are optimized **at build time by Astro** (AVIF/WebP via `<Picture />`). Don't use Vercel's Image Optimization (`/_vercel/image`), which bills per image and isn't needed for a static site.
- Don't hand-export sizes or commit generated images.
- Budget: the hero image is ≤ 250 KB at the mobile width, and an initial page load is ≤ 1 MB total on mobile.
- Don't serve images from third-party hosts.

## Caching

Vercel clears its edge cache on every deploy, so you never need to purge anything by hand. Browser caching still has to be right:

| Files | `Cache-Control` |
|---|---|
| `/_astro/**` (hashed JS/CSS/images/fonts) | `public, max-age=31536000, immutable` |
| HTML and other unhashed files | Vercel default (`public, max-age=0, must-revalidate`): leave it alone |

Set the `/_astro` header explicitly in `vercel.json` rather than relying on the framework preset:

```json
{
  "headers": [
    {
      "source": "/_astro/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

Never put a long max-age on an unhashed path.

## Routing

- URL style: **no trailing slash** (e.g. `/about`, if more pages are added). Astro uses `trailingSlash: 'never'` and `build.format: 'file'` (which emits `about.html`), and Vercel uses `cleanUrls: true` and `trailingSlash: false`. Change both sides together or not at all.
- With `build.format: 'file'`, `Astro.url.pathname` can end in `.html` at build time. Normalize it before comparing paths: `pathname.replace(/(\/index)?\.html$/, '') || '/'`.
- Use `src/pages/404.astro` for the not-found page. Vercel serves it automatically.
- Put redirects (e.g. old URLs) in `vercel.json` `redirects`, not in client-side JS.
