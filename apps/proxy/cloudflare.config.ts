import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "ff14-profile-card",
    entrypoint,
    compatibilityDate: "2025-01-01",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      // The built web SPA (see `publicDir` in vite.config.mts).
      ASSETS: bindings.assets(),
    },
  },
});
