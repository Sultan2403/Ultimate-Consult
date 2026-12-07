import { z } from "zod";
import { envSchema } from "./envSchema";

// Same pattern as Chess-Vault's src/config/env.ts: validate once at startup, export the result for
// main.jsx (which renders ConfigErrorFallback on failure) and the parsed values as the default export.

const validateEnv = () => {
  const result = envSchema.safeParse({
    VITE_API_URL: import.meta.env.VITE_API_URL,
    MODE: import.meta.env.MODE,
    DEV: import.meta.env.DEV,
    PROD: import.meta.env.PROD,
  });

  if (!result.success) {
    console.error("❌ Invalid Frontend Environment Variables:");
    console.error(JSON.stringify(z.flattenError(result.error).fieldErrors, null, 2));
  }

  return result;
};

export const envResult = validateEnv();

// When validation fails, main.jsx never renders the app, so these fallbacks only keep imports from crashing.
const env = envResult.success
  ? envResult.data
  : {
      VITE_API_URL: import.meta.env.VITE_API_URL ?? "",
      MODE: import.meta.env.MODE ?? "development",
      DEV: import.meta.env.DEV ?? true,
      PROD: import.meta.env.PROD ?? false,
    };

export default env;
