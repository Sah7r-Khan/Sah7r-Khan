# Brand guidelines — layout checklist

Companion to [`../branding.md`](../branding.md). Use this when building a page,
README, slide or app screen.

## Layout checklist

- [ ] Background is `#0F0615` (or `#0A0410` for the deepest panels).
- [ ] Exactly one accent gradient on the view (hero, primary button, or heading).
- [ ] Headings in Space Grotesk; body in Inter; labels in JetBrains Mono.
- [ ] Section labels are mono, uppercase, accent-coloured (e.g. `01 — About`).
- [ ] Cards use `--surface` with a `--border` edge; hover lifts + accent border.
- [ ] Primary buttons: gradient fill, `#0F0615` text, pill radius.
- [ ] Body text ≥ `#E8DCF5`; never rely on `--dim` for reading text.
- [ ] Respect `prefers-reduced-motion` — disable transforms and reveals.
- [ ] Interactive elements have a visible focus ring (`--purple`).

## Spacing & shape

- Radius: `16px` cards, `10px` small, `999px` pills.
- Section padding: `clamp(3.5rem, 9vw, 6.5rem)` vertical.
- Content width: `min(100% - 2.5rem, 1120px)`.

## Imagery

- Prefer the SVG banner/logo assets in [`/assets`](../../assets) over raster.
- Use `logo-dark.svg` on dark backgrounds, `logo.svg` on light.
