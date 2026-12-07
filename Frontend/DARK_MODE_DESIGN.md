# Dark mode: Meridian Night

Deep navy-black, soft blue-white text, a lifted periwinkle primary and bright teal. The same product at night: calm, with clear focal points.

Tokens are defined under `[data-theme="dark"]` in [`src/tokens.css`](src/tokens.css). See [DESIGN.md](DESIGN.md) for roles and rules.

## Palette

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Page | `uc-background` | `#0A0F1D` | Navy-black, never pure #000 |
| Recessed band | `uc-canvas` | `#070B16` | One step darker than the page |
| Card | `uc-surface-layer-1` | `#111A2D` | Cards, inputs, tables |
| Inset | `uc-surface-layer-2` | `#17213A` | Illustration frames, hover rows, table heads |
| Navy band | `uc-surface-inverse` | `#13245C` | A step bluer than the page so it still reads as a band; outlined by `border-base` |
| Text | `uc-text-primary` | `#E7ECF7` | 16.1:1 on page |
| Secondary | `uc-text-secondary` | `#B2BDD3` | 10.1:1 |
| Muted | `uc-text-muted` | `#8793AE` | 6.2:1 on page, 5.2:1 on inset |
| Rule | `uc-border-base` | `#1F2A44` | |
| Interactive rule | `uc-border-interactive` | `#2F3C5C` | |
| Control rule | `uc-border-strong` | `#56658A` | 3.0:1 on card |
| Primary | `uc-primary` | `#7C9CFF` | Periwinkle: 7.3:1 on page; dark text on it (`#0A1440`) 6.8:1 |
| Primary hover | `uc-primary-hover` | `#9DB4FF` | Hover gets lighter in dark mode |
| Primary tint | `uc-primary-soft` | `#18245A` | Icon wells |
| Teal | `uc-accent` / `uc-accent-text` | `#3DD6C6` | Text-safe in dark (10.6:1), so both tokens share it |
| Success | `uc-success` | `#46C98A` | |
| Warning | `uc-warning` | `#F2A848` | |
| Error | `uc-error` | `#F2837A` | |

## Notes

- Buttons flip: the primary button is periwinkle with dark text. Never put white text on `uc-primary` in dark mode; always use `text-uc-on-primary`.
- Brightness carries hierarchy: canvas is darker than the page (recessed); cards and insets are lighter (raised).
- Faint motifs (`MeridianArcs`, the hero glow) use opacity on a token, so they dim automatically. Check that they stay subtle.
- `theme-color` meta for dark is `#0A0F1D`.
