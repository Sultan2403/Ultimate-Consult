import { cn } from "../../Helpers/Utils/cn";
import { Stagger, StaggerItem } from "./Reveal";

/** Eyebrow label + heading + optional intro, used at the top of every page section. Fades up line by line. */
export default function SectionHeading({ eyebrow, title, intro, id, align = "left", className }) {
  return (
    <Stagger className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <StaggerItem
          as="p"
          y={8}
          className={cn("flex items-center gap-3 text-label-caps uppercase text-uc-accent-text", align === "center" && "justify-center")}
        >
          <span className="h-px w-6 bg-uc-accent" aria-hidden="true" />
          {eyebrow}
        </StaggerItem>
      )}
      <StaggerItem as="h2" id={id} className="mt-3 text-balance font-display text-display-lg text-uc-text-primary">
        {title}
      </StaggerItem>
      {intro && (
        <StaggerItem as="p" className="mt-4 text-pretty text-body-lg text-uc-text-secondary">
          {intro}
        </StaggerItem>
      )}
    </Stagger>
  );
}
