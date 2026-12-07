import { AlertTriangle, Mail, RefreshCw, ShieldAlert, Terminal } from "lucide-react";
import Button from "../UI/Button";

// Ported from Chess-Vault's ConfigErrorFallback. Production shows only what stops working,
// never raw keys or URLs.
const CAPABILITY_DESCRIPTIONS = {
  VITE_API_URL: "The contact form and admin area can't reach the server.",
};

const DEFAULT_CAPABILITY_ERROR = "A required service is unavailable.";

/** Rendered by main.jsx instead of the app when env validation fails (src/config/env.js). */
export default function ConfigErrorFallback({ errors, isDev = false }) {
  const errorEntries = Object.entries(errors).filter(([, messages]) => messages?.length);
  const affectedCapabilities = [
    ...new Set(errorEntries.map(([key]) => CAPABILITY_DESCRIPTIONS[key] ?? DEFAULT_CAPABILITY_ERROR)),
  ];
  const Icon = isDev ? AlertTriangle : ShieldAlert;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-uc-background p-4">
      <div className="w-full max-w-lg rounded-card border border-uc-border-base bg-uc-surface-layer-1 p-6 shadow-raised">
        <div className="flex items-center gap-3 border-b border-uc-border-base pb-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-ui bg-uc-error/10 text-uc-error">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display text-headline-lg text-uc-text-primary">
              {isDev ? "Configuration error" : "Site unavailable"}
            </h1>
            <p className="text-body-sm text-uc-text-muted">
              {isDev ? "Environment variable validation failed" : "Unable to start core services"}
            </p>
          </div>
        </div>

        {isDev ? (
          <div className="mt-5 space-y-4">
            <p className="text-body-sm text-uc-text-secondary">
              Ultimate Consult can't start because some frontend environment variables are missing or invalid:
            </p>

            <div className="space-y-2.5 rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-3.5 font-mono text-figure-sm">
              {errorEntries.map(([key, messages]) => (
                <div key={key} className="space-y-1">
                  <span className="font-semibold text-uc-primary">{key}</span>
                  <ul className="list-inside list-disc text-uc-error">
                    {messages.map((message) => (
                      <li key={message}>{message}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-3 text-body-sm text-uc-text-muted">
              <div className="flex items-center gap-2 font-medium text-uc-text-secondary">
                <Terminal className="h-4 w-4 text-uc-accent-text" aria-hidden="true" />
                <span>How to fix:</span>
              </div>
              <p className="mt-1">
                Set the variables above in <code className="font-mono text-uc-primary">Frontend/.env</code> (see{" "}
                <code className="font-mono text-uc-primary">.env.example</code>), then restart the dev server.
              </p>
            </div>

            <Button fullWidth onClick={() => window.location.reload()}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Reload
            </Button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="text-body-sm text-uc-text-secondary">
              The site hit a configuration problem while starting. These features are affected:
            </p>

            <ul className="space-y-2 rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-3.5 text-body-sm text-uc-error">
              {affectedCapabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{capability}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-3 text-body-sm text-uc-text-secondary">
              <Mail className="h-4 w-4 shrink-0 text-uc-accent-text" aria-hidden="true" />
              <span>
                You can still reach us at <a className="font-medium text-uc-primary underline" href="mailto:hello@ultimateconsult.com.ng">hello@ultimateconsult.com.ng</a>.
              </span>
            </div>

            <Button fullWidth onClick={() => window.location.reload()}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
