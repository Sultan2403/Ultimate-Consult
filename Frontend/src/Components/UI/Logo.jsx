import { cn } from "../../Helpers/Utils/cn";

/**
 * Wordmark: a tile with two ruled entries and a heavier total line, like the foot of a ledger page,
 * followed by the name. `inverse` is for use on surface-inverse bands.
 */
export default function Logo({ inverse = false, className }) {
  const tile = inverse ? "fill-uc-text-on-inverse" : "fill-uc-primary";
  const ink = inverse ? "fill-uc-surface-inverse" : "fill-uc-on-primary";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className={tile} />
        <rect x="8" y="9.5" width="16" height="2" rx="1" className={ink} opacity="0.5" />
        <rect x="8" y="14.5" width="10" height="2" rx="1" className={ink} opacity="0.5" />
        <rect x="8" y="20.5" width="16" height="3" rx="1" className={ink} />
      </svg>
      <span
        className={cn(
          "font-display text-[1.0625rem] font-extrabold tracking-[-0.02em]",
          inverse ? "text-uc-text-on-inverse" : "text-uc-text-primary",
        )}
      >
        Ultimate Consult
      </span>
    </span>
  );
}
