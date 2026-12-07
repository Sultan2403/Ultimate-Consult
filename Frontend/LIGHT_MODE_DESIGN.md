# Light mode: Meridian Day

Cool blue-white paper, near-black navy ink, a strong meridian blue and teal for totals and actions. Crisp and confident, like a well-designed finance product.

Tokens are defined under `:root, [data-theme="light"]` in [`src/tokens.css`](src/tokens.css). See [DESIGN.md](DESIGN.md) for roles and rules.

## Palette

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Page | `uc-background` | `#F5F7FB` | Cool off-white, never pure white |
| Recessed band | `uc-canvas` | `#ECF0F7` | Alternating section bands |
| Card | `uc-surface-layer-1` | `#FFFFFF` | Cards and inputs sit on the page |
| Inset | `uc-surface-layer-2` | `#EEF2F8` | Illustration frames, hover rows, table heads |
| Navy band | `uc-surface-inverse` | `#0C1A4B` | Contact panel, footer, founder placeholder |
| Ink | `uc-text-primary` | `#101828` | 16.6:1 on page |
| Secondary | `uc-text-secondary` | `#475467` | 7.2:1 on page |
| Muted | `uc-text-muted` | `#5D6B82` | 5.0:1 on page, 4.8:1 on inset |
| Rule | `uc-border-base` | `#DDE3EE` | Hairlines |
| Interactive rule | `uc-border-interactive` | `#C4CDDD` | Secondary buttons, tags |
| Control rule | `uc-border-strong` | `#8390A8` | Input borders, 3.2:1 on white |
| Meridian blue | `uc-primary` | `#1D3FD1` | 7.3:1 on page; white text on it 7.8:1 |
| Blue hover | `uc-primary-hover` | `#1733B0` | |
| Blue tint | `uc-primary-soft` | `#E7ECFD` | Icon wells |
| Teal | `uc-accent` | `#0E9F9A` | 3.0:1: fills, rules, markers and focus ring only |
| Teal text | `uc-accent-text` | `#0A7470` | 5.2:1 on page |
| Success | `uc-success` | `#12744A` | 4.9:1 on page, 4.5:1 on inset |
| Warning | `uc-warning` | `#A35A00` | 4.9:1 |
| Error | `uc-error` | `#C0352B` | 5.2:1 |

## Notes

- White cards on the cool page read as a sheet laid on a desk. Don't put white cards on a white section.
- The navy band is the only large dark area in light mode. Use it at most twice per page (contact, footer), plus the founder placeholder.
- Text on a teal fill uses `uc-on-accent` (dark), never white.
- `theme-color` meta for light is `#F5F7FB`.
