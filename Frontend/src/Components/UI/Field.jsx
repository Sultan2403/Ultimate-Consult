import { useId } from "react";
import { cn } from "../../Helpers/Utils/cn";

/**
 * Labelled input or textarea with hint and error text.
 * `icon` is a lucide component shown inside the left edge; `trailing` is a node (e.g. a show-password button).
 * Pass `hideLabel` to keep the label for screen readers only (search boxes).
 */
export default function Field({
  label,
  hint,
  error,
  multiline = false,
  rows = 4,
  icon: Icon,
  trailing,
  hideLabel = false,
  className,
  ...props
}) {
  const id = useId();
  const descId = error || hint ? `${id}-desc` : undefined;
  const Control = multiline ? "textarea" : "input";

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className={cn("text-body-sm font-semibold text-uc-text-primary", hideLabel && "sr-only")}>
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-uc-text-muted"
          />
        )}
        <Control
          id={id}
          rows={multiline ? rows : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={descId}
          className={cn(
            "w-full rounded-ui border bg-uc-surface-layer-1 text-body-md text-uc-text-primary",
            "placeholder:text-uc-text-muted transition-colors duration-150",
            "focus:outline-none focus-visible:outline-none focus:ring-2",
            multiline ? "px-3.5 py-3" : "h-11 px-3.5",
            Icon && "pl-10",
            trailing && "pr-11",
            error
              ? "border-uc-error focus:ring-uc-error/25"
              : "border-uc-border-strong hover:border-uc-text-muted focus:border-uc-primary focus:ring-uc-primary/20",
          )}
          {...props}
        />
        {trailing && <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>}
      </div>

      {(error || hint) && (
        <p id={descId} className={cn("text-body-sm", error ? "text-uc-error" : "text-uc-text-muted")}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
