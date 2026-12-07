import { Component } from "react";
import { RefreshCw, RotateCw } from "lucide-react";
import Button from "../UI/Button";
import StatusScreen from "./StatusScreen";

// After a deploy, an open tab can ask for a lazy-loaded chunk that no longer exists.
const isStaleChunkError = (error) =>
  /dynamically imported module|Importing a module script failed|ChunkLoadError|Loading chunk/i.test(
    `${error?.name} ${error?.message}`,
  );

const HOME = "/";

/**
 * Catches render errors anywhere below it and shows a recoverable page instead of a blank screen.
 * Pass `resetKey` (e.g. the route path) to clear the error when the user navigates.
 */
export default class ErrorBoundary extends Component {
  state = { error: null, resetKey: this.props.resetKey };

  static getDerivedStateFromError(error) {
    return { error };
  }

  static getDerivedStateFromProps(props, state) {
    // A new resetKey means the user moved on: drop the old error.
    if (props.resetKey !== state.resetKey) return { error: null, resetKey: props.resetKey };
    return null;
  }

  componentDidCatch(error, info) {
    // Hook a reporting service in here when there is one.
    console.error("Unhandled application error", error, info?.componentStack);
  }

  // As in Chess-Vault: re-render the children, which is enough for transient errors.
  handleRetry = () => this.setState({ error: null });

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const reload = (
      <Button onClick={() => window.location.reload()}>
        <RotateCw className="h-4 w-4" aria-hidden="true" />
        Reload page
      </Button>
    );

    if (isStaleChunkError(error)) {
      return (
        <StatusScreen eyebrow="Update available" title="A new version of the site is out." actions={reload}>
          <p>Reload the page to get the latest version.</p>
        </StatusScreen>
      );
    }

    return (
      <StatusScreen
        eyebrow="Something went wrong"
        title="This page hit an unexpected error."
        actions={
          <>
            <Button onClick={this.handleRetry}>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try again
            </Button>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Reload page
            </Button>
            <Button href={HOME} variant="ghost">
              Go to the home page
            </Button>
          </>
        }
      >
        <p>
          Try again, or reload the page if it keeps happening. If the problem continues, contact us on WhatsApp or by email and we'll sort it out.
        </p>
        {import.meta.env.DEV && (
          <pre className="max-h-48 overflow-auto rounded-ui border border-uc-border-base bg-uc-surface-layer-2 p-3 font-mono text-figure-sm text-uc-error">
            {String(error?.stack || error)}
          </pre>
        )}
      </StatusScreen>
    );
  }
}
