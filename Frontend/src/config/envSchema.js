import { z } from "zod";

// The env schema, shared by src/config/env.js (runtime, same pattern as Chess-Vault) and
// vite.config.js (build-time check, so CI fails before a misconfigured site is deployed).
// Plain JS with no import.meta, so Node can load it from the Vite config.
//
// To add a variable: add it here, to .env.example, and to CAPABILITY_DESCRIPTIONS in ConfigErrorFallback.jsx.

const isLocalhost = (value) => {
  try {
    return ["localhost", "127.0.0.1"].includes(new URL(value).hostname);
  } catch {
    return false;
  }
};

export const envSchema = z
  .object({
    VITE_API_URL: z.url({ protocol: /^https?$/, error: "VITE_API_URL must be a valid http(s) URL" }),
    MODE: z.string().default("development"),
    DEV: z.boolean().default(true),
    PROD: z.boolean().default(false),
  })
  .superRefine((env, ctx) => {
    // Production builds must talk to the API over HTTPS (localhost allowed for `vite preview`).
    if (env.PROD && env.VITE_API_URL.startsWith("http://") && !isLocalhost(env.VITE_API_URL)) {
      ctx.addIssue({ code: "custom", path: ["VITE_API_URL"], message: "VITE_API_URL must use https:// in production" });
    }
  });
