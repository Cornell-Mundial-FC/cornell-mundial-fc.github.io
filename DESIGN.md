# Design

## Theme

Matched to the club's live Weebly template (per Matias, 2026-07-19): centered crest header, centered letter-spaced uppercase nav with a dark box on the active tab, full-width hero photo with serif titles overlaid, centered red serif section headings, serif body in a centered column. Normal club-website register — NOT a marketing/landing-page structure.

## Color (OKLCH)

| Token | Value | Use |
|---|---|---|
| `--bg` | `oklch(1 0 0)` | body background |
| `--ink` | `oklch(0.21 0.01 25)` | body text (≥7:1 on bg) |
| `--muted` | `oklch(0.45 0.015 25)` | secondary text (≥4.5:1) |
| `--red` | `oklch(0.50 0.185 27)` | primary — carnelian, kit red |
| `--red-deep` | `oklch(0.36 0.13 27)` | drenched panels, hover |
| `--black` | `oklch(0.17 0.005 25)` | footer, nav, crest black |
| `--line` | `oklch(0.90 0.005 25)` | hairlines, table rules |
| `--tint` | `oklch(0.97 0.006 27)` | faint red-tinted surface |

White text on red/black fills, always.

## Typography

Weebly theme fonts, one consistent scale everywhere:

- **Headings**: Lora 500 — h1 ink centered (page titles), h2 red centered (sections), h3 ink centered.
- **Body**: Gentium Book Plus 17px (the theme's Gentium Basic successor).
- **Nav/labels**: Mulish, uppercase, 0.15em letter-spacing.

## Layout

- Max content width 1100px; full-bleed photo and red bands break out.
- Fixtures/results as real tables with hairline rules.
- No card grids for prose; cards only for people (leadership) and photos.

## Motion

- Hero: one slow photo scale + headline rise on load (animation-based, visible by default, disabled under reduced motion).
- Hovers: 150–200ms ease-out color/underline shifts. Nothing scroll-gated.

## Components

Sticky black nav with crest · red tryout callout band · fixture table · results by season with `<details>` for older years · people cards · photo grid + `<dialog>` lightbox · black footer with crest and motto.
