# Seeker Week

Static GitHub Pages site for the Seeker Week workshop at IslandDAO v4 in Koh Samui, Thailand, June 15-19, 2026.

Live site: <https://beeman.github.io/seeker-week/>

## Edit content

Workshop pages live in `content/` as Markdown. Code fences are rendered with syntax highlighting.

To add a page:

1. Add a Markdown file to `content/`.
2. Add that file to the `pages` list in `assets/app.js`.
3. Push or merge into the configured GitHub Pages source branch.

## Preview locally

This site has no build step. Serve the repo root with any static file server:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Deployment

GitHub Pages is currently configured to publish the repo root directly. The included workflow in `.github/workflows/pages.yml` can be used later if the repo is switched to a GitHub Actions Pages source.

For the current direct-publish setup, confirm the Pages source in GitHub repository settings under **Pages**.
