import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  // Serve the built web SPA (apps/web) as static assets from this same Worker.
  // Requests that don't match an asset fall through to the Worker, which handles
  // the `/api/*` routes and the SPA fallback. Run `pnpm build:web` before
  // building or deploying so that ../web/dist exists.
  publicDir: "../web/dist",
  server: {
    // apps/web's dev server proxies `/api` to this port.
    port: 8787,
    strictPort: true,
  },
});
