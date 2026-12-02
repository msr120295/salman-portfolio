import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const read = (relative: string) => readFileSync(path.join(root, relative), "utf8");

describe("GitHub Pages deployment", () => {
  it("renders the root route into static HTML at build time", () => {
    const config = read("vite.config.ts");
    expect(config).toMatch(/pages:\s*\[\s*\{\s*path:\s*"\/"\s*\}/);
    expect(config).toMatch(/prerender:\s*\{\s*enabled:\s*true/);
    expect(config).toMatch(/autoStaticPathsDiscovery:\s*false/);
  });

  it("publishes dist/client to the gh-pages branch from the Pages workflow", () => {
    const workflow = read(".github/workflows/deploy-pages.yml");
    expect(workflow).toMatch(/GITHUB_PAGES:\s*"?1"?/);
    expect(workflow).toMatch(/gh-pages -d dist\/client --dotfiles/);
    expect(workflow).not.toMatch(/upload-pages-artifact|actions\/deploy-pages/);

    const pkg = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
    expect(pkg.scripts["deploy"]).toMatch(/gh-pages -d dist\/client --dotfiles/);
  });

  it("ships the portrait as a bundled file, not a hosted-only asset pointer", () => {
    expect(existsSync(path.join(root, "src/assets/salman-portrait.png"))).toBe(true);
    expect(read("src/routes/index.tsx")).not.toMatch(/__l5e|asset\.json/);
  });
});
