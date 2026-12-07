import { cn } from "../../Helpers/Utils/cn";

// Keys match the backend's consultationStatus enum.
const styles = {
  Pending: "bg-uc-warning/10 text-uc-warning",
  Completed: "bg-uc-success/10 text-uc-success",
  Cancelled: "bg-uc-text-muted/10 text-uc-text-muted",
};

export default function StatusPill({ status = "Pending", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-ui px-2 py-0.5 text-body-sm font-semibold",
        styles[status] ?? styles.Cancelled,
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
