import Logo from "../UI/Logo";

/**
 * Full-page message for states where the app can't render normally (crash, bad config).
 * Uses only tokens and plain elements, so it works outside providers and the router.
 */
export default function StatusScreen({ eyebrow, title, children, actions }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-uc-background px-5 py-12">
      <div className="w-full max-w-lg">
        <Logo />
        <div className="mt-8 rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6 sm:p-8">
          <p className="text-label-caps uppercase text-uc-accent-text">{eyebrow}</p>
          <h1 className="mt-2 font-display text-display-md text-uc-text-primary">{title}</h1>
          <div className="mt-4 space-y-3 text-body-md text-uc-text-secondary">{children}</div>
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </main>
  );
}
