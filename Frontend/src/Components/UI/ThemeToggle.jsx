import { Monitor, Moon, Sun } from "lucide-react";
import useTheme from "../../Hooks/useTheme";
import { cn } from "../../Helpers/Utils/cn";

// Cycles system -> light -> dark, so "system" (the default) stays reachable.
const NEXT = { system: "light", light: "dark", dark: "system" };
const META = {
  system: { icon: Monitor, label: "System theme" },
  light: { icon: Sun, label: "Light theme" },
  dark: { icon: Moon, label: "Dark theme" },
};

export default function ThemeToggle({ className }) {
  const { theme, setTheme } = useTheme();
  const { icon: Icon, label } = META[theme];
  const nextLabel = META[NEXT[theme]].label.toLowerCase();

  return (
    <button
      type="button"
      onClick={() => setTheme(NEXT[theme])}
      aria-label={`${label}. Switch to ${nextLabel}`}
      title={`${label} (click for ${nextLabel})`}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-ui border border-uc-border-interactive bg-uc-surface-layer-1",
        "text-uc-text-secondary transition-colors hover:border-uc-accent hover:text-uc-text-primary",
        className,
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
