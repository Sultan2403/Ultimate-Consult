import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { z } from "zod";
import "./index.css";
import App from "./App.jsx";
import ConfigErrorFallback from "./Components/System/ConfigErrorFallback";
import ErrorBoundary from "./Components/System/ErrorBoundary";
import { envResult } from "./config/env";

const root = createRoot(document.getElementById("root"));

if (!envResult.success) {
  root.render(
    <StrictMode>
      <ConfigErrorFallback errors={z.flattenError(envResult.error).fieldErrors} isDev={import.meta.env.DEV} />
    </StrictMode>,
  );
} else {
  root.render(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
