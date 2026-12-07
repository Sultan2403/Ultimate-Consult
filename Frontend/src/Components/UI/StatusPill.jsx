import { cn } from "../../Helpers/Utils/cn";

// Keys match the backend's consultationStatus enum.
const styles = {
  Pending: "bg-uc-warning/15 text-uc-warning",
  Completed: "bg-uc-success/15 text-uc-success",
  Cancelled: "bg-uc-muted/15 text-uc-muted",
};

export default function StatusPill({ status, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-body-sm font-semibold",
        styles[status] ?? styles.Cancelled,
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
