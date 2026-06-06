# Seeker Week

Astro + Starlight site for the Seeker Week workshop at IslandDAO v4 in Koh Samui, Thailand, June 15-19, 2026.

Live site: <https://beeman.github.io/seeker-week/>

## Edit content

Workshop pages live in `src/content/docs/` as Markdown. Code fences are rendered with syntax highlighting.

To add a page:

1. Add a Markdown file to `src/content/docs/`.
2. Add that page to the `sidebar` list in `astro.config.mjs`.
3. Push or merge into `main` to deploy through GitHub Actions.

## Preview locally

Install dependencies with Bun:

```bash
bun install
```

Start the Astro dev server:

```bash
bun dev
```

Open the URL printed by Astro, usually `http://localhost:4321/seeker-week/`.

## Commands

| Command | Action |
| --- | --- |
| `bun astro` | Run Astro CLI commands. |
| `bun build` | Build the production site to `dist/`. |
| `bun dev` | Start the local dev server. |
| `bun install` | Install dependencies from `bun.lock`. |
| `bun preview` | Preview the built site locally. |

## Deployment

GitHub Pages is configured to build with Bun and publish Astro's `dist/` output from `.github/workflows/pages.yml`.

Confirm the Pages source in GitHub repository settings under **Pages** is set to **GitHub Actions**.
