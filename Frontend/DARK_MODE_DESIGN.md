# Dark mode: Ledger Night

Near-black with a green cast, soft green-white text, a lifted mint primary and warm brass. The same ledger, read under a desk lamp.

Tokens are defined under `[data-theme="dark"]` in [`src/tokens.css`](src/tokens.css). See [DESIGN.md](DESIGN.md) for roles and rules.

## Palette

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Page | `uc-background` | `#0C1310` | Green-black, never pure #000 |
| Recessed band | `uc-canvas` | `#090F0C` | One step darker than the page |
| Panel | `uc-surface-layer-1` | `#121B17` | Cards, inputs, tables |
| Inset | `uc-surface-layer-2` | `#19241F` | Hover rows, selected, table heads |
| Green band | `uc-surface-inverse` | `#0A1E17` | Stays deep green; outlined by `border-base` so it still reads as a panel |
| Text | `uc-text-primary` | `#E7ECE8` | 15.7:1 on page |
| Secondary | `uc-text-secondary` | `#B0BDB6` | 9.7:1 |
| Muted | `uc-text-muted` | `#85948C` | 5.9:1 on page, 5.0:1 on inset |
| Rule | `uc-border-base` | `#222E29` | |
| Interactive rule | `uc-border-interactive` | `#324039` | |
| Control rule | `uc-border-strong` | `#5E6E66` | 3.3:1 on panel |
| Primary | `uc-primary` | `#5CC49A` | Mint: 8.8:1 on page; dark text on it (`#06271B`) 7.5:1 |
| Primary hover | `uc-primary-hover` | `#7AD4B0` | Hover gets lighter in dark mode |
| Primary tint | `uc-primary-soft` | `#143429` | Icon wells |
| Brass | `uc-accent` / `uc-accent-text` | `#E0A94A` | Text-safe in dark (8.9:1), so both tokens share it |
| Success | `uc-success` | `#4CC38A` | |
| Warning | `uc-warning` | `#F0A04B` | |
| Error | `uc-error` | `#F07B6E` | |

## Notes

- Buttons flip: the primary button is mint with dark text. Never put white text on `uc-primary` in dark mode; always use `text-uc-on-primary`.
- Brightness carries hierarchy: canvas is darker than the page (recessed), panels and insets are lighter (raised).
- `theme-color` meta for dark is `#0C1310`.
