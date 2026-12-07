import { cn } from "../../Helpers/Utils/cn";

/**
 * The Meridian motif: longitude lines on a globe, drawn as nested arcs.
 * Decorative only. Colour comes from `currentColor`, so set it with a text-* token class
 * and keep it faint (e.g. text-uc-primary/15).
 */
export default function MeridianArcs({ className }) {
  const widths = [40, 90, 140, 190, 240];

  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={cn("pointer-events-none", className)}>
      <g stroke="currentColor" strokeWidth="1.25">
        <circle cx="300" cy="300" r="290" />
        <line x1="300" y1="10" x2="300" y2="590" />
        <line x1="10" y1="300" x2="590" y2="300" />
        {widths.map((rx) => (
          <ellipse key={`m${rx}`} cx="300" cy="300" rx={rx} ry="290" />
        ))}
        {[100, 190, 255].map((ry) => (
          <ellipse key={`p${ry}`} cx="300" cy="300" rx="290" ry={ry} strokeDasharray="2 6" />
        ))}
      </g>
    </svg>
  );
}
