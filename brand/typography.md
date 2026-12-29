# Typography

Three typefaces, each with one job.

| Role | Typeface | Weights | Notes |
| --- | --- | --- | --- |
| Display / headings | **Space Grotesk** | 500, 600, 700 | Tight, geometric. `letter-spacing: -0.02em` on large sizes. |
| Body / UI | **Inter** | 400, 500, 600 | Line-height 1.6–1.65 for reading. |
| Code / labels | **JetBrains Mono** | 400, 500 | Eyebrows, tags, counts; uppercase with `letter-spacing: 0.12–0.14em`. |

System fallbacks: `"Segoe UI", system-ui, Arial, sans-serif` for sans, and
`Consolas, monospace` for mono.

## Scale (fluid)

| Level | Size |
| --- | --- |
| Hero (h1) | `clamp(2.3rem, 6.4vw, 4.4rem)` |
| Section (h2) | `clamp(1.8rem, 4.4vw, 2.8rem)` |
| Card (h3) | `1.05–1.2rem` |
| Body | `1rem` (lead `1.05–1.3rem`) |
| Eyebrow / label | `0.78–0.85rem`, mono, uppercase |

## Rules

- One display face for every heading; never mix Space Grotesk with another
  display font.
- Labels and metadata are mono and uppercase — this is the S7R-d "tech" signal.
- Keep body measure under ~65 characters (`max-width: 62ch`).
