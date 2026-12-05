# floriniulianpopescu.github.io

Portfolio site. Astro 5, Tailwind CSS v4, MDX content edited with Keystatic,
search by Pagefind. Built and served as static files.

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `bun install`     | Install dependencies                                      |
| `bun run dev`     | Dev server at http://localhost:4321, CMS at /keystatic    |
| `bun run build`   | Type check, build to `dist/`, then build the search index |
| `bun run preview` | Serve `dist/` locally (search works here)                 |
| `bun run check`   | `astro check` only                                        |
| `bun run lint`    | Biome lint and format check                               |
| `bun run format`  | Biome auto-fix and format                                 |

English pages are served at `/`, Romanian at `/ro/`. Interface text (menu,
headings, buttons) is in `src/i18n/ui.ts`. Each page in `src/pages/` is a thin
wrapper around a view in `src/views/`, so there is one `ro/` twin per page.

Projects live in `src/content/projects/en/` and `src/content/projects/ro/`,
edited in Keystatic as "Projects (English)" and "Projects (Romanian)". Give a
project the same title in both so the EN | RO switch links the two versions.
Their fields are defined twice, in `src/content.config.ts` and
`keystatic.config.ts`, so change both together.

The hover distortion is in `src/styles/global.css` and
`src/components/DistortionFilters.astro`. It applies to links, buttons and
headings; add `data-distort` to any element to opt in, `data-distort="off"`
to opt out.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`, which lints, builds
and publishes `dist/` to GitHub Pages. In the repo's Settings → Pages, the
source must be set to **GitHub Actions**.

## Romanian ț and Ț

Neither font has ț or Ț, so `src/fonts/*-romanian-patch.woff2` supply them,
built from each font's own comma-below glyphs. If the Fontsource packages
change, rebuild them with `python3 scripts/romanian-font-patch.py` (needs
`pip install fonttools brotli`).
