# Ultimate Consult: Frontend Design System ("Meridian")

## 1. Overview & brand philosophy

Ultimate Consult is a founder-led accounting and financial-management practice for small and medium-sized businesses. Visitors are deciding whether to trust someone with their books and their tax position, so the design's first job is **credibility**. The second is to feel modern and capable: a practice that runs on good systems, not paper files.

**Meridian** is confident and clear: deep blue, a teal accent, a geometric sans for headings, and product-style illustrations that show the work.

- **Show the work.** Each section is anchored by a concrete artefact: a P&L, a reconciliation, a filing calendar, a budget chart. These say "we produce this for you" better than adjectives.
- **Calm, not flat.** Generous space, hairline borders and one soft glow in the hero. No gradient-blob wallpaper, sheen sweeps, confetti or hover-scale on everything.
- **Teal means a result or an action.** The accent marks totals, the next deadline, the final step, eyebrow rules, list markers and focus rings. It is not decoration.
- **The meridian motif** (longitude lines, `MeridianArcs`) is the brand's texture. Use it faintly, behind content, at most once per section.

Tagline: **Smart solutions. Real results.**

---

## 2. Themes: Meridian Day (light) & Meridian Night (dark)

**Light is the default.** Dark and system (follow the OS) are opt-in through the theme toggle.

- [Light mode specification: Meridian Day](LIGHT_MODE_DESIGN.md)
- [Dark mode specification: Meridian Night](DARK_MODE_DESIGN.md)

### Architecture

- Tokens are CSS custom properties in [`src/tokens.css`](src/tokens.css), stored as bare RGB channels under `:root, [data-theme="light"]` and `[data-theme="dark"]`.
- [`tailwind.config.js`](tailwind.config.js) maps each one to a `uc-*` colour through `withOpacity()`, so opacity modifiers work: `bg-uc-primary/10`.
- `index.html` sets `data-theme` before first paint (no flash). `ThemeProvider` (`src/Contexts/ThemeProvider.jsx`) keeps it in sync, stores the choice under `uc-theme` in localStorage, follows OS changes when set to "system", and cross-fades colours for 250ms on a switch.
- Read or change the theme with `useTheme()` (`src/Hooks/useTheme.js`). `ThemeToggle` cycles light → dark → system.

> [!IMPORTANT]
> **Single definition rule.** Components use the semantic `uc-*` tokens only. Never write `dark:` colour variants, raw hex values, or Tailwind palette colours (`blue-600`, `slate-100`…) in components. If a colour is missing, add a token to both themes in `tokens.css` and `tailwind.config.js`, then document it here.

### Semantic tokens

| Token | Light | Dark | Use for |
| :--- | :--- | :--- | :--- |
| `uc-background` | `#F5F7FB` | `#0A0F1D` | Page background |
| `uc-canvas` | `#ECF0F7` | `#070B16` | Recessed full-width bands between sections |
| `uc-surface-layer-1` | `#FFFFFF` | `#111A2D` | Cards, panels, inputs, tables |
| `uc-surface-layer-2` | `#EEF2F8` | `#17213A` | Inset wells, illustration frames, hover rows, table heads |
| `uc-surface-inverse` | `#0C1A4B` | `#13245C` | Deep navy: contact panel, footer, founder placeholder |
| `uc-text-primary` | `#101828` | `#E7ECF7` | Headings, body, figures |
| `uc-text-secondary` | `#475467` | `#B2BDD3` | Descriptions, supporting copy |
| `uc-text-muted` | `#5D6B82` | `#8793AE` | Metadata, timestamps, hints, placeholders |
| `uc-text-on-inverse` | `#E8EDFB` | `#E8EDFB` | Text on `surface-inverse` |
| `uc-text-on-inverse-muted` | `#A9B6DA` | `#A9B6DA` | Secondary text on `surface-inverse` |
| `uc-border-base` | `#DDE3EE` | `#1F2A44` | Hairlines, card outlines, dividers |
| `uc-border-interactive` | `#C4CDDD` | `#2F3C5C` | Secondary buttons, tags, toggles |
| `uc-border-strong` | `#8390A8` | `#56658A` | Form control borders (≥3:1 against their surface) |
| `uc-border-on-inverse` | `#24357A` | `#2D428C` | Rules on `surface-inverse` |
| `uc-primary` | `#1D3FD1` | `#7C9CFF` | Primary buttons, links, emphasis in headings, chart series |
| `uc-primary-hover` | `#1733B0` | `#9DB4FF` | Hover on primary |
| `uc-on-primary` | `#FFFFFF` | `#0A1440` | Text/icons on primary |
| `uc-primary-soft` | `#E7ECFD` | `#18245A` | Tinted containers, icon wells |
| `uc-on-primary-soft` | `#1D3FD1` | `#AFC1FF` | Icons/text on primary-soft |
| `uc-accent` | `#0E9F9A` | `#3DD6C6` | Teal **fills and rules**: totals, next deadline, final step, markers, focus ring |
| `uc-accent-hover` | `#0B8A86` | `#6BE2D6` | Hover on accent fills |
| `uc-accent-text` | `#0A7470` | `#3DD6C6` | Accent used as **text** (eyebrows, step numbers) |
| `uc-on-accent` | `#032622` | `#032622` | Text/icons on an accent fill |
| `uc-accent-on-inverse` | `#3DD6C6` | `#3DD6C6` | Accent on `surface-inverse` |
| `uc-success` | `#12744A` | `#46C98A` | Completed, filed, reconciled, positive change |
| `uc-warning` | `#A35A00` | `#F2A848` | Pending, over budget, problems |
| `uc-error` | `#C0352B` | `#F2837A` | Validation and API errors |

Status colours pass 4.5:1 as text on every surface. For tinted fills use `/10` (`bg-uc-success/10 text-uc-success`).

`uc-accent` is only 3.0:1 on the light page: fine for fills, rules, markers and the focus ring, **not** for text. Use `uc-accent-text` for teal words.

---

## 3. Typography

1. **Manrope** (`font-display`): headings `display-*` and `headline-lg`, at 700–800 with tight tracking. Geometric, confident, modern.
2. **Inter** (`font-body`, the default): interface, body copy, `headline-md` and below, buttons, forms, tables.
3. **IBM Plex Mono** (`font-mono`): **every figure**: naira amounts, dates in tables, counts, step numbers, IDs. Always add `.tnum` so columns line up.

| Token | Size / line height | Face | Use |
| :--- | :--- | :--- | :--- |
| `display-xl` | clamp(38→58px) / 1.05, 800, −0.035em | Manrope | Hero heading only |
| `display-lg` | clamp(32→44px) / 1.1, 800, −0.03em | Manrope | Section headings |
| `display-md` | clamp(26→34px) / 1.15, 800, −0.025em | Manrope | Page titles (admin), big stats |
| `headline-lg` | 22 / 30px, 700 | Manrope | Card titles (services), mission |
| `headline-md` | 20 / 28px, 600 | Inter | Card titles, list headings |
| `headline-sm` | 17 / 24px, 600 | Inter | Panel titles |
| `body-lg` | 18 / 28px | Inter | Intros, long-form paragraphs |
| `body-md` | 15 / 24px | Inter | Default body |
| `body-sm` | 13 / 20px | Inter | Metadata, hints, table cells |
| `figure-lg` | 22 / 28px, 500 | Mono | Totals, summary counts |
| `figure-md` | 15 / 24px, 500 | Mono | Figures in body text |
| `figure-sm` | 13 / 20px | Mono | Table figures, step numbers |
| `label-caps` | 11 / 16px, 600, +0.1em, uppercase | Inter | Eyebrows, table heads, illustration labels |

Use `text-balance` on headings and `text-pretty` on intros. Keep running text to `max-w-prose` (62ch). A heading may put its key phrase in `text-uc-primary` (hero only).

---

## 4. Shape, elevation & spacing

- **Radii:** `rounded-ui` (10px) for buttons, inputs, pills, tags and illustration frames; `rounded-card` (14px) for cards and panels. Small inner details (calendar cells, bars) use 3–4px.
- **Elevation is by value steps and hairlines:**
  - Level 0: `bg-uc-background` (or `bg-uc-canvas` for a recessed band)
  - Level 1: `bg-uc-surface-layer-1 border border-uc-border-base`
  - Level 2 (hover / selected / inset): `bg-uc-surface-layer-2`, border steps up to `border-uc-border-interactive`
  - Floating (sticky header, hero report card and its chips, the credential badge): add `shadow-raised`. Nothing else uses a shadow.
- **Glow:** one soft `bg-uc-primary/10 blur-3xl` disc behind the hero report, and a faint accent glow in the founder placeholder. Nowhere else.
- **Layout:** content width `max-w-content` (1160px), gutters `px-5 sm:px-8`, section rhythm `py-20 lg:py-28` (or `lg:py-24` for canvas bands). Bands alternate `background` and `canvas` with `border-y border-uc-border-base`.

---

## 5. Visual anchors (`src/Components/Visuals`, `Sections/Hero`)

Every section has one anchor, so the page never reads as a wall of text:

| Section | Anchor |
| :--- | :--- |
| Hero | `LedgerCard` (monthly P&L) + two floating chips (next PAYE remittance, cash-position sparkline) over `MeridianArcs` and a soft glow |
| Sound familiar? | An icon in a warning-tinted well per problem |
| Services | A vignette per pillar: `ReconcileVignette`, `FilingVignette`, `BudgetVignette`, `ScenarioVignette` |
| How it works | Consultation photo (with a primary tint) beside a vertical timeline of icon markers; the last step is teal |
| About | Founder portrait (navy placeholder with initials and arcs until a photo exists) + floating FCA badge |
| Contact | `MeridianArcs` faintly in the navy panel |

Rules for illustrations:
- All figures are **illustrative and generic**. Never a real client's numbers, and nothing that reads as a promised result (no "+40% profit").
- They are decorative: `aria-hidden="true"`, with any meaning also stated in text nearby.
- Build them from tokens so they follow the theme. No bitmap screenshots.
- Real photography (the founder, the workspace) beats illustration wherever it exists. Ship photos resized (≤1600px, ~100 KB) with `srcSet`, `loading="lazy"`, explicit width/height and a descriptive `alt`.

---

## 6. Components (`src/Components/UI`, `src/Components/System`)

| Component | Notes |
| :--- | :--- |
| `Button` | `primary` (one per view), `secondary`, `ghost`, `destructive`, `inverse` (on navy bands). `href` makes an `<a>`, `to` a router `<Link>`. `loading` + `loadingText` disables and relabels. |
| `Field` | Label, input or textarea (`multiline`), `hint`, `error`, optional `icon` and `trailing` node. `hideLabel` keeps the label for screen readers. Errors are linked with `aria-describedby`. |
| `Alert` | `tone="error"` (role alert) or `"success"` (role status). |
| `StatusPill` | Keys match the backend `consultationStatus` enum: Pending, Completed, Cancelled. |
| `Spinner` | Inline loading state with a visible label. |
| `ThemeToggle` | Cycles light → dark → system; the icon shows the current setting. |
| `Reveal`, `Stagger`, `StaggerItem` | `Reveal.jsx`. One-time fade-up on scroll (`Reveal`), or a group whose children fade up in sequence (`Stagger` + `StaggerItem`). If a grid's gaps are drawn by a background colour, keep the cells solid and stagger their contents. |
| `SectionHeading` | Eyebrow + `h2` + intro. Pass `id` and point the section's `aria-labelledby` at it. |
| `Logo` | Tile + wordmark. `inverse` on navy bands. |
| `ErrorBoundary` | As in Chess-Vault (Try again / Reload), plus: wraps each route too (`App.jsx`, cleared on navigation) and detects stale-chunk errors after a deploy. |
| `ConfigErrorFallback` | Ported from Chess-Vault. Rendered by `main.jsx` instead of the app when env validation fails: field errors in dev, affected capabilities only in production. |

Admin pages share `Components/Admin/AdminShell.jsx`.

---

## 7. Motion

Built with `motion/react`. Motion should feel like the page settling into place, never performing.

- **Reduced motion is global:** `<MotionConfig reducedMotion="user">` in `App.jsx`. Users who ask for less motion still get opacity fades, but no movement or scaling. Don't add per-component `useReducedMotion` checks unless an effect isn't a transform (the scenario chart's clip-path wipe is the one case).
- **Entrances:** fade + 8–16px rise, 0.4–0.6s, ease `[0.22, 1, 0.36, 1]`, once per element (`viewport={{ once: true }}`). Stagger siblings by 0.06–0.1s.
- **On scroll:** section headings (eyebrow, title, intro in sequence), problem and service grids, about stats and values, the contact block.
- **On load:** header slides down; hero copy staggers in; report rows settle and the total lands last; the chips arrive, then float slowly (6s, ±6px); the sparkline draws itself.
- **Data comes alive once:** budget bars grow from the axis, reconciliation ticks pop in row by row, the scenario chart wipes in left to right.
- **Interaction:** service cards lift 4px on hover (spring); buttons press to 98%; the theme icon rotates on swap (as in Chess-Vault); the mobile menu expands in height; form alerts fade in.
- **Admin:** pages fade up; table rows stagger quickly (capped at 12 steps so long lists don't drag).
- **Never:** looping attention-seekers on content, parallax, bounce on text, or motion that delays reading by more than about a second.

## 8. Content & configuration

- All public copy and contact details are in [`src/Content/site.js`](src/Content/site.js). The founder card shows initials until `FOUNDER.photo` is set.
- Environment variables follow Chess-Vault's pattern: a **zod** schema ([`src/config/envSchema.js`](src/config/envSchema.js)) parsed at startup by [`src/config/env.js`](src/config/env.js), which exports `envResult` and a default `env`. Read values as `env.VITE_API_URL`, never `import.meta.env` directly. Unlike Chess-Vault, `vite.config.js` also runs the same schema, so `vite build` fails on bad config. `.env.example` lists every variable.

Voice: plain, specific and confident. Talk about the owner's problem and what they get. Avoid "premium", "cutting-edge", "world-class" and anything you couldn't show evidence for.

---

## 9. Accessibility checklist

- Text meets WCAG AA (4.5:1) on every surface it sits on; form borders and the focus ring meet 3:1. Re-check if you change a value.
- Every section has `aria-labelledby` pointing at its heading; the home page has a skip link to `#main`.
- Keyboard: global `:focus-visible` teal outline; the mobile menu closes on Escape.
- Motion respects `prefers-reduced-motion` globally via `MotionConfig` (fades only), plus CSS smooth scroll and the spinner.
- External links say they open in a new tab (visually hidden text). Illustrations are `aria-hidden`.
