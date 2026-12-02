import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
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

  it("uses the shared deploy script from the Pages workflow and local command", () => {
    const workflow = read(".github/workflows/deploy-pages.yml");
    expect(workflow).toMatch(/GITHUB_PAGES:\s*"?1"?/);
    expect(workflow).toContain("bun run deploy --check");
    expect(workflow).toMatch(/bun run deploy\s*\\/);
    expect(workflow).not.toMatch(/upload-pages-artifact|actions\/deploy-pages/);

    const pkg = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
    expect(pkg.scripts["deploy"]).toBe("node scripts/deploy-pages.mjs");
  });

  it("ships the portrait as a bundled file, not a hosted-only asset pointer", () => {
    expect(existsSync(path.join(root, "src/assets/salman-portrait.png"))).toBe(true);
    expect(read("src/routes/index.tsx")).not.toMatch(/__l5e|asset\.json/);
  });
});

describe("static output selection", () => {
  const checkOutput = (directories: string[]) => {
    const cwd = mkdtempSync(path.join(tmpdir(), "pages-output-"));
    try {
      for (const directory of directories) {
        mkdirSync(path.join(cwd, directory), { recursive: true });
        writeFileSync(path.join(cwd, directory, "index.html"), "<!doctype html><title>Portfolio</title>");
      }
      return spawnSync(process.execPath, [path.join(root, "scripts/deploy-pages.mjs"), "--check"], {
        cwd,
        encoding: "utf8",
      });
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  };

  it("selects Nitro output when dist/client does not exist", () => {
    const result = checkOutput([".output/public"]);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe("GitHub Pages output: .output/public");
  });

  it("falls back to the sandbox output", () => {
    const result = checkOutput(["dist/client"]);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe("GitHub Pages output: dist/client");
  });

  it("prefers Nitro output when both static exports exist", () => {
    const result = checkOutput([".output/public", "dist/client"]);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe("GitHub Pages output: .output/public");
  });

  it("stops before publishing if no prerendered index exists", () => {
    const result = checkOutput([]);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Build with GITHUB_PAGES=1 before deploying.");
  });
});
