# Palette — S7R-d Luxe Dark

The S7R-d palette is drawn from the **S7R Luxe Dark** VS Code theme: deep
purple-black surfaces lit by a magenta → purple accent.

## Tokens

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

  --text:   #F8F4FC;
  --text-2: #E8DCF5;
  --muted:  #A89CB5;
  --dim:    #6B5A75;
}
```

**Signature gradient:** `linear-gradient(120deg, #E91E8C 0%, #B565FF 100%)`

## Roles

| Token | Hex | Use |
| --- | --- | --- |
| Accent (magenta) | `#E91E8C` | Primary accent, buttons, links, cursor |
| Accent hover | `#F41A95` | Hover / pressed |
| Magenta bright | `#D946EF` | Highlights, active line numbers |
| Purple | `#9D2FE8` | Secondary accent, focus ring |
| Purple light | `#B565FF` | Gradient end, soft highlights |
| Background | `#0F0615` | App / editor background |
| Deep | `#0A0410` | Darkest panels, inactive tabs |
| Surface | `#150A1F` | Cards, raised panels |
| Surface 2 | `#1F0E2E` | Inset, inactive selection |
| Border | `#2D1540` | Borders, active selection |
| Text | `#F8F4FC` | Primary text |
| Text 2 | `#E8DCF5` | Body on dark |
| Muted | `#A89CB5` | Secondary text |
| Dim | `#6B5A75` | Captions, disabled |

## Contrast — approved pairings

| Foreground | Background | Result |
| --- | --- | --- |
| `#F8F4FC` | `#0F0615` | AAA — primary text |
| `#E8DCF5` | `#150A1F` | AA — body on cards |
| `#A89CB5` | `#0F0615` | AA — secondary text |
| `#0F0615` | `#E91E8C` | AA — label on accent button |
| `#E91E8C` | `#0F0615` | AA — accent text / links |

## Rules

- Accent magenta is for emphasis, not large fills. On magenta, use `#0F0615`
  (near-black) for foreground — it reads better than white.
- Keep body text at `#F8F4FC` / `#E8DCF5` on dark surfaces for AA contrast.
- One accent gradient per view; don't stack competing gradients.
- Don't use `#6B5A75` (dim) for anything smaller than captions on dark.
