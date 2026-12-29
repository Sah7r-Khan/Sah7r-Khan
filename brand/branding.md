# Brand voice & guidelines

**S7R-d [Built Different]** is the name on everything Saghir Ahmad ships.

## Voice

- **Direct.** Say what a tool does in one line.
- **Honest.** Every repo states what is tested and what is not.
- **Practical.** Built to solve a real, everyday problem and be simple to run.

## Principles

1. **Real problems first** — tooling earns its place by removing repetitive work.
2. **Safe defaults** — API keys, dry runs, and never touching the original file.
3. **Readable docs** — a newcomer can run it in minutes.

## Naming

- Products are prefixed `S7R-d`: `S7R-d PPS`, `S7R-d cdr-intel`, …
- The full brand lockup is `S7R-d [Built Different]`.
- Keep the bracketed `[Built Different]` together; don't paraphrase it.

## Do / Don't

| Do | Don't |
| --- | --- |
| Use the magenta → purple gradient for one hero accent | Flood a layout with gradients |
| Keep `[Built Different]` in brackets | Rewrite it as "Build Different" or drop the brackets |
| Lead with what the tool does | Lead with the tech stack |
| Pair accent with near-black `#0F0615` | Put white text on raw magenta |

## Layout checklist

Use this when building a page, README, slide or app screen.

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

See [palette.md](./palette.md) for colour and [typography.md](./typography.md) for type.
