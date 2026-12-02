// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import process from "node:process";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves a project site from a subpath (https://<user>.github.io/<repo>/) and
// only ever serves files. The Pages workflow therefore sets GITHUB_PAGES=1 plus BASE_PATH
// ("/repo/", or "/" for a user/site page): Vite's `base` prefixes every emitted asset URL and
// TanStack Router derives its basepath from that same value, so in-app navigation keeps the
// prefix. The root route is rendered once into dist/client/index.html instead of per request.
// Outside that workflow — Lovable preview, publish, the sandbox dev server — nothing changes.
const isGitHubPages = process.env["GITHUB_PAGES"] === "1";
const pagesBase = process.env["BASE_PATH"] || "/";

export default defineConfig({
  vite: {
    base: isGitHubPages ? pagesBase : "/",
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(isGitHubPages
      ? {
          pages: [{ path: "/" }],
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
        }
      : {}),
  },
});
