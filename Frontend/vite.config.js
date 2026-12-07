import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { z } from "zod";
import { envSchema } from "./src/config/envSchema.js";

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Same schema as the runtime check (src/config/env.js). A bad value fails `vite build`, so CI never
  // deploys a broken site; in dev it only warns and the in-app ConfigErrorFallback explains it.
  const production = mode === "production";
  const result = envSchema.safeParse({
    ...loadEnv(mode, process.cwd(), "VITE_"),
    MODE: mode,
    DEV: !production,
    PROD: production,
  });

  if (!result.success) {
    const fields = z.flattenError(result.error).fieldErrors;
    const lines = Object.entries(fields).map(([key, messages]) => `  - ${key}: ${messages.join("; ")}`);
    const message = `Invalid environment variables (mode "${mode}"):\n${lines.join("\n")}\nSee .env.example.`;
    if (command === "build") throw new Error(message);
    console.warn(`\n⚠  ${message}\n`);
  }

  return {
    plugins: [react()],
  };
});
