# portfolio-website

My portfolio site (React + Vite), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Updating content
All text, projects, and links live in **`src/data/content.js`**. Edit that file; you don't need to touch `App.jsx`.
- Add a project: copy an object in `PROJECTS` (the fields are documented at the top of the list).
- A section with empty content (e.g. `INTERESTS = []`) is hidden automatically, along with its nav link.
- Contact form: paste your Formspree form ID into `CONTACT.formspreeId`.

## Run locally
```bash
npm ci
npm run dev      # dev server
npm run lint     # same check CI runs
npm run build && npm run preview   # production build at /Leilamoumou/
```
