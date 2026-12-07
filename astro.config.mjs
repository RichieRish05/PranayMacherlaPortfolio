// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  // TODO: set to the production domain once it exists (used for canonical URLs / sitemap).
  // site: 'https://example.com',

  // One URL style everywhere: /about (no trailing slash), built as about.html.
  // Must stay in sync with `cleanUrls` / `trailingSlash` in vercel.json.
  trailingSlash: 'never',
  build: { format: 'file' },

  image: {
    // Every <Image>/<Picture> gets srcset + sizes generated unless it overrides `layout`.
    layout: 'constrained',
    responsiveStyles: true,
  },
});
