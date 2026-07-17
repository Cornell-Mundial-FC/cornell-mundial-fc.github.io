# Design

## Theme

Classic football-club program, modernized. Committed color strategy: carnelian red carries 30–50% of the surface (hero, callouts, footer). Pure white body background — warmth lives in the red and the photographs, never in a tinted bg.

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

One superfamily, committed contrast:

- **Display**: Archivo Black — caps, clamp() scale, letter-spacing -0.01em. Jersey/terrace poster energy.
- **Body/UI**: Archivo 400/600/700. Tabular numerals for scores.

Scale ratio ≥1.3. Body max width 68ch.

## Layout

- Max content width 1100px; full-bleed photo and red bands break out.
- Fixtures/results as real tables with hairline rules.
- No card grids for prose; cards only for people (leadership) and photos.

## Motion

- Hero: one slow photo scale + headline rise on load (animation-based, visible by default, disabled under reduced motion).
- Hovers: 150–200ms ease-out color/underline shifts. Nothing scroll-gated.

## Components

Sticky black nav with crest · red tryout callout band · fixture table · results by season with `<details>` for older years · people cards · photo grid + `<dialog>` lightbox · black footer with crest and motto.
