# Ultimate Consult: Frontend Design System ("Ledger")

## 1. Overview & brand philosophy

Ultimate Consult is a founder-led accounting and financial-management practice for small and medium-sized businesses. Visitors are deciding whether to trust someone with their books and their tax position, so the design's job is **credibility**, not novelty.

The visual idea is the **ledger**: ruled paper, tabular figures, a double rule under the total. It shows competence without claiming it.

- **Calm and exact.** Generous space, hairline rules, a disciplined type scale. Nothing shouts.
- **Concrete over adjectives.** Show deliverables (a report, a filed return, a reconciled account) rather than words like "premium" or "innovative".
- **No hype.** No glows, gradient blobs, sheen sweeps, confetti or hover-scale on everything. Motion is a short fade-and-lift on first view, and nothing more.
- **Brass means a result or an action.** The accent marks the total on a statement, eyebrow rules, focus rings and list markers. It is never decoration spread across a page.

Tagline: **Smart solutions. Real results.**

---

## 2. Themes: Ledger Paper (light) & Ledger Night (dark)

Light, dark and **system** (the default) are supported.

- [Light mode specification: Ledger Paper](LIGHT_MODE_DESIGN.md)
- [Dark mode specification: Ledger Night](DARK_MODE_DESIGN.md)

### Architecture

- Tokens are CSS custom properties in [`src/tokens.css`](src/tokens.css), stored as bare RGB channels under `:root, [data-theme="light"]` and `[data-theme="dark"]`.
- [`tailwind.config.js`](tailwind.config.js) maps each one to a `uc-*` colour through `withOpacity()`, so opacity modifiers work: `bg-uc-primary/10`.
- `index.html` sets `data-theme` before first paint (no flash). `ThemeProvider` (`src/Contexts/ThemeProvider.jsx`) keeps it in sync, stores the choice under `uc-theme` in localStorage, follows OS changes while on "system", and cross-fades colours for 250ms on a switch.
- Read or change the theme with `useTheme()` (`src/Hooks/useTheme.js`). `ThemeToggle` cycles system, light, dark.

> [!IMPORTANT]
> **Single definition rule.** Components use the semantic `uc-*` tokens only. Never write `dark:` colour variants, raw hex values, or Tailwind palette colours (`emerald-600`, `slate-100`…) in components. If a colour is missing, add a token to both themes in `tokens.css` and `tailwind.config.js`, then document it here.

### Semantic tokens

| Token | Light | Dark | Use for |
| :--- | :--- | :--- | :--- |
| `uc-background` | `#F6F5F0` | `#0C1310` | Page background |
| `uc-canvas` | `#EFEEE7` | `#090F0C` | Recessed full-width bands between sections |
| `uc-surface-layer-1` | `#FFFFFF` | `#121B17` | Cards, panels, inputs, tables |
| `uc-surface-layer-2` | `#EEF0EA` | `#19241F` | Inset wells, hover rows, selected items, table heads |
| `uc-surface-inverse` | `#0F2B22` | `#0A1E17` | Deep-green bands: contact panel, footer |
| `uc-text-primary` | `#14211C` | `#E7ECE8` | Headings, body, figures |
| `uc-text-secondary` | `#4A5751` | `#B0BDB6` | Descriptions, supporting copy |
| `uc-text-muted` | `#616D66` | `#85948C` | Metadata, timestamps, hints, placeholders |
| `uc-text-on-inverse` | `#ECF1ED` | `#ECF1ED` | Text on `surface-inverse` |
| `uc-text-on-inverse-muted` | `#A3B8AE` | `#A3B8AE` | Secondary text on `surface-inverse` |
| `uc-border-base` | `#DFE2DA` | `#222E29` | Hairline rules, card outlines, dividers |
| `uc-border-interactive` | `#C9CFC6` | `#324039` | Secondary buttons, tags, toggles |
| `uc-border-strong` | `#838E87` | `#5E6E66` | Form control borders (≥3:1 against their surface) |
| `uc-border-on-inverse` | `#26463A` | `#243E34` | Rules on `surface-inverse` |
| `uc-primary` | `#0F4C3A` | `#5CC49A` | Primary buttons, links, key brand marks |
| `uc-primary-hover` | `#0B3D2E` | `#7AD4B0` | Hover on primary |
| `uc-on-primary` | `#FFFFFF` | `#06271B` | Text/icons on primary |
| `uc-primary-soft` | `#E1EDE6` | `#143429` | Tinted containers, icon wells |
| `uc-on-primary-soft` | `#0F4C3A` | `#8CD6B6` | Icons/text on primary-soft |
| `uc-accent` | `#B7791F` | `#E0A94A` | Brass **fills and rules only**: total rule, eyebrow rule, markers, focus ring |
| `uc-accent-hover` | `#A06818` | `#ECBA64` | Hover on accent fills |
| `uc-accent-text` | `#8A5A12` | `#E0A94A` | Accent used as **text** (eyebrows, step numbers) |
| `uc-on-accent` | `#1A1405` | `#1F1504` | Text on an accent fill |
| `uc-accent-on-inverse` | `#E0A94A` | `#E0A94A` | Accent on `surface-inverse` |
| `uc-success` | `#1C7449` | `#4CC38A` | Completed, filed, reconciled |
| `uc-warning` | `#9A5800` | `#F0A04B` | Pending, needs attention |
| `uc-error` | `#B42318` | `#F07B6E` | Validation and API errors |

Status colours pass 4.5:1 as text on every surface. For tinted fills use `/10` (`bg-uc-success/10 text-uc-success`).

`uc-accent` is only 3.3:1 on paper in light mode: fine for rules, markers and the focus ring, **not** for text. Use `uc-accent-text` for brass words.

---

## 3. Typography

One family system, three roles:

1. **Source Serif 4** (`font-display`): headings `display-*` and `headline-lg`, the founder's name, the mission. Gives literary, professional authority.
2. **IBM Plex Sans** (`font-body`, the default): interface, body copy, `headline-md` and below, buttons, forms, tables.
3. **IBM Plex Mono** (`font-mono`): **every figure**: naira amounts, dates in tables, counts, step numbers, IDs. Always add `.tnum` so columns line up.

| Token | Size / line height | Face | Use |
| :--- | :--- | :--- | :--- |
| `display-xl` | clamp(38→56px) / 1.08, 600 | Serif | Hero heading only |
| `display-lg` | clamp(32→44px) / 1.12, 600 | Serif | Section headings |
| `display-md` | clamp(26→34px) / 1.18, 600 | Serif | Page titles (admin), big stats |
| `headline-lg` | 24 / 32px, 600 | Serif | Card titles (services), mission |
| `headline-md` | 20 / 28px, 600 | Sans | Card titles, list headings |
| `headline-sm` | 17 / 24px, 600 | Sans | Panel titles |
| `body-lg` | 18 / 28px | Sans | Intros, long-form paragraphs |
| `body-md` | 15 / 24px | Sans | Default body |
| `body-sm` | 13 / 20px | Sans | Metadata, hints, table cells |
| `figure-lg` | 22 / 28px, 500 | Mono | Totals, summary counts |
| `figure-md` | 15 / 24px, 500 | Mono | Figures in body text |
| `figure-sm` | 13 / 20px | Mono | Table figures, step numbers |
| `label-caps` | 11 / 16px, 600, +0.1em, uppercase | Sans | Eyebrows, table heads, field groups |

Use `text-balance` on headings and `text-pretty` on intros. Keep running text to `max-w-prose` (62ch).

---

## 4. Shape, elevation & spacing

- **Radii:** `rounded-ui` (4px) for buttons, inputs, pills and tags; `rounded-card` (6px) for cards and panels. No `rounded-full` buttons or cards. Circles are only for status dots and tiny check marks.
- **Elevation is by value steps and hairlines,** not shadows:
  - Level 0: `bg-uc-background` (or `bg-uc-canvas` for a recessed band)
  - Level 1: `bg-uc-surface-layer-1 border border-uc-border-base`
  - Level 2 (hover / selected / inset): `bg-uc-surface-layer-2`, border steps up to `border-uc-border-interactive`
  - Floating (sticky header, the hero report card): add `shadow-raised`. Nothing else uses a shadow.
- **Layout:** content width `max-w-content` (1160px), page gutters `px-5 sm:px-8`, section rhythm `py-20 lg:py-28` (or `lg:py-24` for canvas bands).
- **Section bands alternate** `background` and `canvas` with `border-y border-uc-border-base`, like pages in a ledger.

---

## 5. Signature motifs

- **The ledger card** (`Sections/Hero/LedgerCard.jsx`): a monthly P&L in mono figures on ruled paper, with a brass double rule under the total and a row of completed checks. Its figures are illustrative and must stay generic: never a real client's numbers.
- **`.ledger-ruled`**: faint horizontal rules every 2rem. Use for the report card, the founder placeholder and empty states. Not for large areas of text.
- **Eyebrow:** a 24px brass rule, then `label-caps` text in `uc-accent-text` (`SectionHeading`).
- **Numbering:** `01`, `02`… in `font-mono tnum uc-accent-text` for problems, services and steps.
- **Lists of deliverables:** rows separated by `border-uc-border-base`, each led by a 12px brass dash.

---

## 6. Components (`src/Components/UI`)

| Component | Notes |
| :--- | :--- |
| `Button` | `primary` (one per view), `secondary`, `ghost`, `destructive`, `inverse` (on green bands). `href` makes an `<a>`, `to` a router `<Link>`. `loading` + `loadingText` disables and relabels. |
| `Field` | Label, input or textarea (`multiline`), `hint`, `error`, optional `icon` and `trailing` node. `hideLabel` keeps the label for screen readers. Errors are linked with `aria-describedby`. |
| `Alert` | `tone="error"` (role alert) or `"success"` (role status). |
| `StatusPill` | Keys match the backend `consultationStatus` enum: Pending, Completed, Cancelled. |
| `Spinner` | Inline loading state with a visible label. |
| `ThemeToggle` | Cycles system, light, dark; the icon shows the current setting. |
| `Reveal` | One-time fade-and-lift on scroll via `motion`; skipped under reduced motion. Don't reveal children of a grid whose gaps are drawn by a background colour; reveal the grid instead. |
| `SectionHeading` | Eyebrow + serif `h2` + intro. Pass `id` and point the section's `aria-labelledby` at it. |
| `Logo` | Ledger tile + wordmark. `inverse` on green bands. |

Admin pages share `Components/Admin/AdminShell.jsx` (top bar with wordmark, theme toggle, log out).

---

## 7. Content

All public copy and contact details are in [`src/Content/site.js`](src/Content/site.js). The founder card shows initials until `FOUNDER.photo` is set.

Voice: plain, specific and confident. Talk about the owner's problem and what they get. Avoid "premium", "cutting-edge", "world-class" and anything you couldn't show evidence for.

---

## 8. Accessibility checklist

- Text meets WCAG AA (4.5:1) on every surface it sits on; form borders and the focus ring meet 3:1. Re-check if you change a value.
- Every section has `aria-labelledby` pointing at its heading; the home page has a skip link to `#main`.
- Keyboard: global `:focus-visible` brass outline; the mobile menu closes on Escape.
- Motion respects `prefers-reduced-motion` (Reveal, hero entrance, smooth scroll, spinner).
- External links say they open in a new tab (visually hidden text).
