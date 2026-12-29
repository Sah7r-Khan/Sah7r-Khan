# Palette — S7R-d Luxe Dark

The S7R-d palette is drawn from the **S7R Luxe Dark** VS Code theme: deep
purple-black surfaces lit by a magenta → purple accent.

## Accent

| Token | Hex | Use |
| --- | --- | --- |
| Accent (magenta) | `#E91E8C` | Primary accent, buttons, links, cursor |
| Accent hover | `#F41A95` | Hover / pressed |
| Magenta bright | `#D946EF` | Highlights, active line numbers |
| Purple | `#9D2FE8` | Secondary accent, focus ring |
| Purple light | `#B565FF` | Gradient end, soft highlights |

**Signature gradient:** `linear-gradient(120deg, #E91E8C 0%, #B565FF 100%)`

## Surfaces (dark)

| Token | Hex | Use |
| --- | --- | --- |
| Background | `#0F0615` | App / editor background |
| Deep | `#0A0410` | Darkest panels, inactive tabs |
| Surface | `#150A1F` | Cards, raised panels |
| Surface 2 | `#1F0E2E` | Inset, inactive selection |
| Border | `#2D1540` | Borders, active selection |

## Text

| Token | Hex | Use |
| --- | --- | --- |
| Text | `#F8F4FC` | Primary text |
| Text 2 | `#E8DCF5` | Body on dark |
| Muted | `#A89CB5` | Secondary text |
| Dim | `#6B5A75` | Captions, disabled |

## Rules

- Accent magenta is for emphasis, not large fills. On magenta, use `#0F0615`
  (near-black) for foreground — it reads better than white.
- Keep body text at `#F8F4FC` / `#E8DCF5` on dark surfaces for AA contrast.
- One accent gradient per view; don't stack competing gradients.
