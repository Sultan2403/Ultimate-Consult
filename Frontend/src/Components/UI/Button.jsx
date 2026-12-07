import { cn } from "../../Helpers/Utils/cn";

const variants = {
  primary: "bg-uc-primary text-uc-on-primary hover:bg-uc-primary/90 shadow-sm",
  secondary: "border border-uc-border-strong bg-uc-surface text-uc-text hover:bg-uc-surface-2",
  ghost: "text-uc-muted hover:bg-uc-surface-2 hover:text-uc-text",
  destructive: "border border-uc-error/40 text-uc-error hover:bg-uc-error/10",
};

const sizes = {
  sm: "h-9 px-3 text-body-sm",
  md: "h-11 px-5 text-body-md",
  lg: "h-12 px-6 text-body-md",
};

/** Renders a <button>, or an <a> when `href` is given. */
export default function Button({ variant = "primary", size = "md", href, className, children, ...props }) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-ui font-semibold transition-colors duration-150",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-uc-accent",
    "disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
