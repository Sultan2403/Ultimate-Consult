import { Link } from "react-router-dom";
import { cn } from "../../Helpers/Utils/cn";

const variants = {
  // The one high-emphasis action per view.
  primary: "bg-uc-primary text-uc-on-primary hover:bg-uc-primary-hover",
  // Quiet partner to primary.
  secondary:
    "border border-uc-border-interactive bg-uc-surface-layer-1 text-uc-text-primary hover:border-uc-border-strong hover:bg-uc-surface-layer-2",
  ghost: "text-uc-text-secondary hover:bg-uc-surface-layer-2 hover:text-uc-text-primary",
  destructive: "border border-uc-error/40 text-uc-error hover:bg-uc-error/10",
  // For use on surface-inverse bands only.
  inverse: "bg-uc-text-on-inverse text-uc-surface-inverse hover:bg-uc-text-on-inverse/90",
};

const sizes = {
  sm: "h-9 px-3 text-body-sm",
  md: "h-11 px-5 text-body-md",
  lg: "h-12 px-6 text-body-md",
};

/**
 * Renders a <button>; an <a> when `href` is given; a router <Link> when `to` is given.
 * `loading` disables the button and swaps in `loadingText`.
 */
export default function Button({
  variant = "primary",
  size = "md",
  href,
  to,
  loading = false,
  loadingText,
  fullWidth = false,
  className,
  children,
  type = "button",
  disabled,
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-ui font-semibold",
    "transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] motion-reduce:active:scale-100",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading && loadingText ? loadingText : children}
    </button>
  );
}
