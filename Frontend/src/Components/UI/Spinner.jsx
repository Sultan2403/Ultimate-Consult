import { LoaderCircle } from "lucide-react";
import { cn } from "../../Helpers/Utils/cn";

export default function Spinner({ label = "Loading", className }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-2 text-body-sm text-uc-text-muted", className)}>
      <LoaderCircle className="h-5 w-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      <span>{label}…</span>
    </span>
  );
}
