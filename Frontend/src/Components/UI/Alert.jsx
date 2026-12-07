import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "../../Helpers/Utils/cn";

const tones = {
  error: { icon: CircleAlert, classes: "border-uc-error/30 bg-uc-error/10 text-uc-error" },
  success: { icon: CircleCheck, classes: "border-uc-success/30 bg-uc-success/10 text-uc-success" },
};

/** Inline status message for API errors and confirmations. Announced to screen readers. */
export default function Alert({ tone = "error", children, className }) {
  const { icon: Icon, classes } = tones[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("flex items-start gap-2.5 rounded-ui border px-3.5 py-3 text-body-sm font-medium", classes, className)}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
