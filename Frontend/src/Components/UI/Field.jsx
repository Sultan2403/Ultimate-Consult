import { useId } from "react";
import { cn } from "../../Helpers/Utils/cn";

const controlClasses =
  "w-full rounded-ui border bg-uc-surface px-3.5 text-body-md text-uc-text placeholder:text-uc-muted/70 " +
  "transition-colors focus:outline-none focus:ring-2 focus:ring-uc-primary/25";

/** Labelled text input or textarea with optional hint and error text. */
export default function Field({ label, hint, error, multiline = false, rows = 4, className, ...props }) {
  const id = useId();
  const describedBy = error || hint ? `${id}-desc` : undefined;
  const Control = multiline ? "textarea" : "input";

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-body-sm font-semibold text-uc-text">
        {label}
      </label>
      <Control
        id={id}
        rows={multiline ? rows : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          controlClasses,
          multiline ? "py-3" : "h-11",
          error ? "border-uc-error focus:ring-uc-error/25" : "border-uc-border-strong hover:border-uc-muted/60 focus:border-uc-primary",
        )}
        {...props}
      />
      {(error || hint) && (
        <p id={describedBy} className={cn("text-body-sm", error ? "text-uc-error" : "text-uc-muted")}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
