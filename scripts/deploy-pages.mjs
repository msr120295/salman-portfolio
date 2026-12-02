import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Nitro's normal output takes priority over Lovable's sandbox output.
const outputDirectory = [".output/public", "dist/client"].find((directory) => {
  const index = path.resolve(directory, "index.html");
  return existsSync(index) && statSync(index).isFile();
});

if (!outputDirectory) {
  console.error(
    "No static site found: expected .output/public/index.html or dist/client/index.html. Build with GITHUB_PAGES=1 before deploying.",
  );
  process.exit(1);
}

console.log(`GitHub Pages output: ${outputDirectory}`);
const args = process.argv.slice(2);
if (!args.includes("--check")) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const cli = path.join(root, "node_modules/gh-pages/bin/gh-pages.js");
  const result = spawnSync(
    process.execPath,
    [cli, "-d", outputDirectory, "--dotfiles", ...args],
    { stdio: "inherit" },
  );
  if (result.error) console.error(result.error.message);
  process.exit(result.status ?? 1);
}