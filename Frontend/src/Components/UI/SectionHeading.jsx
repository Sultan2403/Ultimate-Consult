import { cn } from "../../Helpers/Utils/cn";

/** Eyebrow label + serif heading + optional intro, used at the top of every page section. */
export default function SectionHeading({ eyebrow, title, intro, id, align = "left", className }) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("flex items-center gap-3 text-label-caps uppercase text-uc-accent-text", align === "center" && "justify-center")}>
          <span className="h-px w-6 bg-uc-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-3 text-balance font-display text-display-lg text-uc-text-primary">
        {title}
      </h2>
      {intro && <p className="mt-4 text-pretty text-body-lg text-uc-text-secondary">{intro}</p>}
    </div>
  );
}
