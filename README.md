# Sarthak Bajaj | Portfolio

My personal portfolio, live at https://sarthakbajaj3012.github.io

Built with plain HTML, CSS and JavaScript (ES modules). There is no build step.

## Structure

- `index.html`: page skeleton
- `src/main.js`: renders every section from the JSON data
- `src/styles/main.css`: styling
- `src/data/portfolio.json`: all content (edit this to change text)
- `images/`: photos for the gallery (add entries to `gallery` in the JSON)

## Run locally

The page loads JSON with `fetch`, so open it through a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

GitHub Pages serves the `main` branch from the repository root. Push to `main` and the site updates.

Last updated: 24 December 2026
