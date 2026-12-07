---
paths:
  - "src/components/**"
  - "src/layouts/**"
  - "src/pages/**"
---

# Component rules

## General

- Components are `.astro` files in `src/components/`, PascalCase (`Photo.astro`, `StatsList.astro`).
- Each component does one thing. If it needs a long props list or branches on a "variant" in many places, split it.
- Type props with a `Props` interface in the frontmatter. No `any`.
- Components get their data through props. Only pages and layouts query content, using `getCollection`/`getEntry` from `astro:content`. Never import content files directly.
- Every content type (`profile`, `compcard`) has a schema in `src/content.config.ts`. When you add a field, add it to the schema first.
- Use semantic HTML: `<main>`, `<nav>`, `<figure>`/`<figcaption>`, `<ul>` for grids of photos. Don't build structure out of plain divs when a semantic element fits.

## Styling

- Use scoped `<style>` blocks in the component. Global styles go only in `src/styles/`.
- Use design tokens (`var(--…)`) for every color, font, size, space, radius and duration. See `design-tokens.md`. No raw hex values, px font sizes or magic numbers.
- Prefer CSS grid/flex and intrinsic sizing over media-query breakpoints. Use the token breakpoints when you need one.

## Images

- Always render photos through Astro's `<Image />` / `<Picture />` from `astro:assets`. Never use a bare `<img src="/photos/...">`.
- Always pass `alt`. Use Astro's responsive image `layout` prop (`constrained` / `full-width`) so `srcset` and `sizes` are generated for you. Only set `widths`/`sizes` by hand if the installed Astro version doesn't support `layout`. Check that version's docs, not memory.
- Every image has a known aspect ratio, so nothing shifts while images load. Imported images give you this automatically. Don't override it with CSS that changes the ratio.
- Give the first visible image on a page the `priority` prop (it sets eager loading and `fetchpriority="high"`). Use it on one image per page only. Everything else lazy-loads by default.
- Render photos through `Photo.astro`. It wraps `<Picture>` with the frame, AVIF/WebP formats, crop (`ratio`, `position`) and the desktop-only `fill`. Don't call `<Picture>` directly in pages.
- Every photo needs real alt text, and the schema enforces it.
- Don't crop faces with `object-fit: cover` in ways that cut off the subject. If a crop is needed, set `object-position` for each photo in the content data.

## JavaScript

- The default is none. If interaction is unavoidable (e.g. a lightbox), write it as a small vanilla `<script>` in the component that progressively enhances working HTML. Without JS, the link should still open the full-size image.
- No React/Vue/Svelte islands and no animation libraries.

## Accessibility

- Every interactive element works with the keyboard and has a visible focus style (`--focus-ring` token).
- Respect `prefers-reduced-motion`: motion tokens collapse to `0ms`.
- Text contrast meets WCAG AA against its background.
