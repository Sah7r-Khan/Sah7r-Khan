# Colour tokens (with contrast notes)

Canonical palette: [`../palette.md`](../palette.md). This file adds pairing and
contrast guidance for accessible use.

## Core tokens

```css
:root {
  --accent:       #E91E8C; /* magenta */
  --accent-hover: #F41A95;
  --magenta:      #D946EF;
  --purple:       #9D2FE8;
  --purple-light: #B565FF;

  --bg:        #0F0615;
  --bg-deep:   #0A0410;
  --surface:   #150A1F;
  --surface-2: #1F0E2E;
  --border:    #2D1540;

  --text:  #F8F4FC;
  --text-2:#E8DCF5;
  --muted: #A89CB5;
  --dim:   #6B5A75;
}
```

## Approved pairings

| Foreground | Background | Result |
| --- | --- | --- |
| `#F8F4FC` | `#0F0615` | AAA — primary text |
| `#E8DCF5` | `#150A1F` | AA — body on cards |
| `#A89CB5` | `#0F0615` | AA — secondary text |
| `#0F0615` | `#E91E8C` | AA — label on accent button |
| `#E91E8C` | `#0F0615` | AA — accent text / links |

## Avoid

- White (`#FFFFFF`) text directly on `#E91E8C` — contrast dips below AA at small
  sizes; use `#0F0615` instead.
- `#6B5A75` (dim) for anything smaller than captions on dark backgrounds.
- Pure-accent backgrounds behind long paragraphs.
