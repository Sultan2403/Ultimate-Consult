/** @type {import('tailwindcss').Config} */

// Maps a token to its CSS variable so Tailwind's opacity modifiers work (bg-uc-primary/10).
// Values live in src/tokens.css; the spec is in DESIGN.md.
function withOpacity(variableName) {
  return ({ opacityValue }) =>
    opacityValue !== undefined ? `rgb(var(${variableName}) / ${opacityValue})` : `rgb(var(${variableName}))`;
}

const uc = (name) => withOpacity(`--color-uc-${name}`);

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        uc: {
          // Canvas & surfaces
          background: uc("background"),
          canvas: uc("canvas"),
          "surface-layer-1": uc("surface-layer-1"),
          "surface-layer-2": uc("surface-layer-2"),
          "surface-inverse": uc("surface-inverse"),

          // Text
          "text-primary": uc("text-primary"),
          "text-secondary": uc("text-secondary"),
          "text-muted": uc("text-muted"),
          "text-on-inverse": uc("text-on-inverse"),
          "text-on-inverse-muted": uc("text-on-inverse-muted"),

          // Borders & rules
          "border-base": uc("border-base"),
          "border-interactive": uc("border-interactive"),
          "border-strong": uc("border-strong"),
          "border-on-inverse": uc("border-on-inverse"),

          // Brand
          primary: uc("primary"),
          "primary-hover": uc("primary-hover"),
          "on-primary": uc("on-primary"),
          "primary-soft": uc("primary-soft"),
          "on-primary-soft": uc("on-primary-soft"),
          accent: uc("accent"),
          "accent-hover": uc("accent-hover"),
          "accent-text": uc("accent-text"),
          "on-accent": uc("on-accent"),
          "accent-on-inverse": uc("accent-on-inverse"),

          // Status
          success: uc("success"),
          warning: uc("warning"),
          error: uc("error"),
        },
      },
      fontFamily: {
        display: ['"Source Serif 4"', "Georgia", "serif"],
        body: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        // Display & headline-lg: Source Serif 4 (pair with font-display).
        "display-xl": ["clamp(2.375rem, 4.6vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-lg": ["clamp(2rem, 3.4vw, 2.75rem)", { lineHeight: "1.12", letterSpacing: "-0.018em", fontWeight: "600" }],
        "display-md": ["clamp(1.625rem, 2.5vw, 2.125rem)", { lineHeight: "1.18", letterSpacing: "-0.015em", fontWeight: "600" }],
        "headline-lg": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.01em", fontWeight: "600" }],
        // Headline-md and below: IBM Plex Sans.
        "headline-md": ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.005em", fontWeight: "600" }],
        "headline-sm": ["1.0625rem", { lineHeight: "1.5rem", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.75rem" }],
        "body-md": ["0.9375rem", { lineHeight: "1.5rem" }],
        "body-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        // Figures: IBM Plex Mono with .tnum (pair with font-mono).
        "figure-lg": ["1.375rem", { lineHeight: "1.75rem", letterSpacing: "-0.01em", fontWeight: "500" }],
        "figure-md": ["0.9375rem", { lineHeight: "1.5rem", fontWeight: "500" }],
        "figure-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        "label-caps": ["0.6875rem", { lineHeight: "1rem", letterSpacing: "0.1em", fontWeight: "600" }],
      },
      borderRadius: {
        ui: "0.25rem", // buttons, inputs, pills, small cards
        card: "0.375rem", // cards and panels
      },
      boxShadow: {
        // Depth comes from value steps and hairlines; this is only for floating layers (menus, sticky header).
        raised: "0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.18)",
      },
      maxWidth: {
        content: "1160px",
        prose: "62ch",
      },
      transitionTimingFunction: {
        ledger: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
