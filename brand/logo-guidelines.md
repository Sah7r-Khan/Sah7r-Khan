# Logo

## Concept

A rounded-square tile carrying the signature magenta → purple gradient, with a
single cut-out glyph: a stylised **"7"** bolt — the core of **S7R-d** and a nod
to speed and "built different" tooling.

- Gradient: `#E91E8C → #9D2FE8` (top-left to bottom-right).
- Glyph colour: near-black `#0F0615` on the gradient (white `#FFFFFF` on the
  light-background logo).
- Corner radius ≈ 25% of the tile.

## Lockups

| Asset | Use |
| --- | --- |
| `assets/logo/icon.svg` | App icon, avatar, favicon source |
| `assets/logo/logo-dark.svg` | Icon + `S7R-d` wordmark, for dark backgrounds |
| `assets/logo/logo.svg` | Same, for light backgrounds |
| `assets/logo/wordmark.svg` | Type-only, where the mark is already present |
| `assets/logo/favicon.svg` | Favicon |

The wordmark sets `S7R-d` in Space Grotesk 700 with the gradient, and
`[ BUILT DIFFERENT ]` beneath it in JetBrains Mono, tracked `0.12em`, muted.

## Clear space & size

- Clear space: padding equal to the icon's corner radius (≈ 25% of the tile);
  nothing enters it.
- Minimum icon: `24px` square (favicon `16px` acceptable).
- Minimum horizontal logo: `140px` wide; below that, use the icon alone.

## Backgrounds

| Background | Asset |
| --- | --- |
| Dark (`#0F0615`, `#0A0410`) | `logo-dark.svg` / `icon.svg` |
| Light (`#F8F4FC`, white) | `logo.svg` |
| Photo / busy | icon on a solid tile, never knocked out |

## Misuse — don't

- Re-colour the gradient or swap it for a flat fill.
- Stretch, rotate or add shadows/outlines to the mark.
- Put white text on the raw magenta tile (use `#0F0615`).
- Rewrite `[Built Different]` or separate it from `S7R-d` in the wordmark.
- Place the dark logo on a dark background (use `logo-dark.svg`).
