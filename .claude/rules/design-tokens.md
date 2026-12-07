---
paths:
  - "src/styles/**"
  - "src/components/**"
  - "src/layouts/**"
  - "src/pages/**"
---

# Design token rules

All visual values are defined once, as CSS custom properties in `src/styles/tokens.css`. That file is the source of truth; read it rather than relying on a copy here. Everything else references the tokens. If a value you need doesn't exist, add a token. Don't inline the value.

## Direction: model comp card

The look is a printed comp card: a warm off-white sheet (`--color-bg`), photos in thin black frames (`--frame`), a white card behind the headshot and stats (`--color-surface`), and type in two roles:

- **Name:** a heavy uppercase grotesk (`--font-display`, `--weight-display`), set very large and tight (`--text-name`, `--tracking-name`, `--leading-name`). It's the only big type on the page.
- **Labels:** stats, tagline and contact, in small uppercase with slight tracking (`--text-label`/`--text-tagline`, `--tracking-label`).

The photos are in **color** and supply all the color on the page.

## Token categories

- **Color:** `--color-*`, plus `--frame` and `--focus-ring`.
- **Type:** `--font-*`, `--weight-*`, `--text-*`, `--tracking-*`, `--leading-*`.
- **Space:** the `--space-*` 4px scale, plus layout tokens `--gap`, `--gutter`, `--card-padding` and `--max-width`.
- **Shape & motion:** `--radius` (0, so photos are never rounded), `--duration-*`, `--ease`.
- **Breakpoint:** one breakpoint at `40rem`. Below it everything stacks into a single column, and above it the comp-card grid applies. Custom properties can't be used in media queries, so write `40rem` literally there.

## Rules

- **Naming:** `--{category}-{role}` (`--color-text-muted`), not `--{category}-{value}` (`--gray-500`). Name tokens by purpose.
- **Color:** neutrals only. Never add saturated UI color, gradients, drop shadows, grayscale filters or overlays on top of photos.
- **Type:** at most two families. The display font is still a system stack. When a real face is chosen, self-host it as woff2 with `font-display: swap` and put it first in `--font-display`. Only the name and the 404 heading use `--font-display`. Everything else is uppercase labels or body text.
- **Spacing:** only the scale. If something sits between two steps, choose one of them. Don't add `--space-5`.
- **Motion:** subtle and short. Opacity/transform fades only, no bounces, parallax or scroll-jacking.
- **Dark mode:** not in scope. If it's added, do it only by redefining `--color-*` under `prefers-color-scheme`, without touching components.
