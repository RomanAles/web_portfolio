# Portfolio – Ready-made Programming Projects

A clean, responsive portfolio website to showcase ready‑made programming projects with search, tag filters, a project details modal, and dark mode.

## Features
- Responsive grid of project cards
- Full‑text search and tag filtering
- Project details modal with links and screenshots
- Dark/light theme toggle (persisted)
- No build tools required (pure HTML/CSS/JS)

## Getting Started
1. Open `index.html` in your browser.
2. Edit project data in `assets/data/projects.json`.
3. Replace placeholder images in `assets/img/` and update `favicon.svg`.

## Customization
- Branding: Update the brand text in `index.html` and colors in `assets/css/styles.css`.
- Projects: Add entries to `assets/data/projects.json`:

```json
{
  "title": "Project Title",
  "description": "Short description",
  "tags": ["react", "node"],
  "stack": "React, Node.js",
  "demo": "https://example.com",
  "repo": "https://github.com/yourname/repo",
  "image": "assets/img/your-image.svg"
}
```

## Deploy
- GitHub Pages: Push this folder to a repo and enable Pages (root).
- Netlify/Vercel: Drag‑and‑drop the folder or connect repo. Build command: none, Publish directory: root.

P.S. На данный момент сайт заполнен слуйчаными проектами, в будущем все проекты заменятся на реализованные.


