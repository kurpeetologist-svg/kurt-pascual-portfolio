# Kurt Pascual — Portfolio v1

A static, responsive portfolio built with HTML, CSS, and JavaScript. No build step is required.

## Included

- Home page with three featured projects
- Full NXT-USA Campaign OS case study
- WealthOS product-building case study with embedded prototype
- Beyond the Dashboard decision-intelligence case study
- Interactive playbook tabs, image lightbox, responsive navigation, and scroll reveals
- Local copies of the NXT-USA analytics report and WealthOS concept prototype
- Uploaded NXT-USA campaign graphics and videos

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.
5. Save and wait for GitHub Pages to publish the site.

All site links use relative paths, so the portfolio works as either a user site or a project site.

## Main files

- `index.html` — homepage
- `projects/nxt-usa.html` — flagship NXT-USA case study
- `projects/wealthos.html` — WealthOS case study
- `projects/beyond-dashboard.html` — Beyond the Dashboard case study
- `styles.css` — global design system and responsive styling
- `script.js` — navigation, tabs, lightbox, and reveal interactions
