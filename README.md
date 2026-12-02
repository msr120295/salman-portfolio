# Creative Portfolio

Help me build a professional portfolio page like https://preview.themewagon.com/grunge/. Just as a reference.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8d68c9d6-c83b-4979-9f6a-c174f9accf82).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to GitHub Pages

The site builds to a static bundle GitHub Pages can serve directly: the root route is
prerendered to `index.html` at build time. Nitro normally writes this to `.output/public`;
the Lovable sandbox can write it to `dist/client` instead.

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages**, set **Source** to **Deploy from a branch**, and
   pick branch **gh-pages** with folder **/(root)**.
3. Push to `main`, or run **Deploy to GitHub Pages** manually from the Actions tab.

The workflow builds the site and uses `bun run deploy` to publish to the `gh-pages` branch
with the `gh-pages` package. The shared deploy script selects `.output/public` first,
then falls back to `dist/client`, and requires an `index.html` before publishing.

`.github/workflows/deploy-pages.yml` works out the base path on its own: a project page
serves from `/<repo>/`, a `<user>.github.io` page from `/`. A custom domain needs no code
change; add `VITE_SITE_URL` as a workflow environment value if you want an absolute
`og:image`.

To build with the same settings locally:

```sh
GITHUB_PAGES=1 BASE_PATH=/<repo>/ VITE_SITE_URL=https://<user>.github.io/<repo> bun run build
```

Run `bun run deploy --check` to see which output folder was found without publishing.
Then serve that folder with any static file server.

To publish from your own machine instead of waiting for the workflow:

```sh
GITHUB_PAGES=1 BASE_PATH=/<repo>/ VITE_SITE_URL=https://<user>.github.io/<repo> bun run build
bun run deploy   # Detect the static output and publish it with gh-pages --dotfiles
```

That pushes the detected static output onto the `gh-pages` branch, so it needs write access
to the repository. If neither folder contains `index.html`, deployment stops with a message
asking you to build with `GITHUB_PAGES=1` first.
