# Light mode: Ledger Paper

Warm off-white paper, dark green-black ink, deep ledger-green brand and brass for totals and actions. It should feel like a well-kept set of accounts: quiet and exact.

Tokens are defined under `:root, [data-theme="light"]` in [`src/tokens.css`](src/tokens.css). See [DESIGN.md](DESIGN.md) for roles and rules.

## Palette

| Role | Token | Hex | Notes |
| :--- | :--- | :--- | :--- |
| Paper | `uc-background` | `#F6F5F0` | Warm, slightly yellowed, never pure white |
| Recessed band | `uc-canvas` | `#EFEEE7` | Alternating section bands |
| Sheet | `uc-surface-layer-1` | `#FFFFFF` | Cards and inputs sit "on" the paper |
| Inset | `uc-surface-layer-2` | `#EEF0EA` | Faint green-grey; hover rows, table heads |
| Green band | `uc-surface-inverse` | `#0F2B22` | Contact panel and footer |
| Ink | `uc-text-primary` | `#14211C` | 15.2:1 on paper |
| Commentary | `uc-text-secondary` | `#4A5751` | 6.9:1 on paper |
| Margin notes | `uc-text-muted` | `#616D66` | 5.0:1 on paper, 4.8:1 on inset |
| Rule | `uc-border-base` | `#DFE2DA` | Hairlines |
| Interactive rule | `uc-border-interactive` | `#C9CFC6` | Secondary buttons, tags |
| Control rule | `uc-border-strong` | `#838E87` | Input borders, 3.3:1 on white |
| Ledger green | `uc-primary` | `#0F4C3A` | 9.1:1 on paper; white text on it 9.9:1 |
| Green hover | `uc-primary-hover` | `#0B3D2E` | |
| Green tint | `uc-primary-soft` | `#E1EDE6` | Icon wells |
| Brass | `uc-accent` | `#B7791F` | 3.3:1: rules, markers and focus ring only |
| Brass text | `uc-accent-text` | `#8A5A12` | 5.4:1 on paper |
| Success | `uc-success` | `#1C7449` | 5.3:1 |
| Warning | `uc-warning` | `#9A5800` | 5.1:1 |
| Error | `uc-error` | `#B42318` | 6.0:1 |

## Notes

- Cards are white on warm paper, so the white reads as a sheet laid on the desk. Don't put white cards on a white section.
- The green band (`surface-inverse`) is the only large dark area in light mode. Use it at most twice per page (contact, footer).
- `theme-color` meta for light is `#F6F5F0`.
