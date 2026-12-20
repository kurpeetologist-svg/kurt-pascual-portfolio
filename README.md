# Kurt Pascual — Portfolio v6

Static site, no build step. Works on GitHub Pages as-is.

## What's new in v6
- **Orbit hero** — projects circle the headline on a spiral. Drag to spin, click a card to open it.
- **Depth carousel** — centre card sharp, side cards shrink and blur. Used for the Work section, every project gallery, and the Résumé / Contact prompts.
- **Project pages** — `project.html?p=<slug>` renders any project from `assets/js/projects.js`.

## Edit content
- Projects: `assets/js/projects.js` (one block per project; images in `assets/work/<slug>/`).
- Résumé PDF: replace `assets/docs/kurt-pascual-resume.pdf` (path set once in `assets/js/site.js` → `RESUME_URL`).
- Styles: `assets/css/site.css`. Behaviour: `assets/js/site.js`.

The older case-study pages (`nxt-usa.html`, `wealthos.html`, `beyond-dashboard.html`, `nxt-analytics.html`) still use `styles.css` / `script.js`.

## Preview locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```
