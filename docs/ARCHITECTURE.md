# Portfolio Architecture

## Delivery model

`source/` contains the editable React + TypeScript application and its public assets. Production builds are written to `source/dist/`. The repository root also contains the generated static bundle for GitHub Pages, which needs the `/skalyan-portfolio/` base path. Vercel, Cloudflare Pages, and Firebase Hosting serve the root-based production build from `source/dist/`.

```mermaid
flowchart LR
  Visitor[Visitor browser] --> Host[Static hosting]
  Host --> Entry[Built index.html]
  Entry --> App[React app bundle]
  App --> Style[Styles and visual effects]
  App --> Media[Images and project media]
  App --> Docs[Project PDFs and résumé]
```

The portfolio itself is static. Any behavior that depends on a project backend is described in that project's source repository or technical documentation.

## Important paths

| Path                                                    | Role                                                            |
| ------------------------------------------------------- | --------------------------------------------------------------- |
| `source/src/`                                           | Editable React components, content, and application styles      |
| `source/package.json`                                   | Development, build, audit, and formatting commands              |
| `source/public/`                                        | App media, project PDFs, and résumé                             |
| `source/dist/`                                          | Generated root-based production build                           |
| `index.html`, `assets/index-*.js`, `assets/index-*.css` | GitHub Pages bundle with the repository subpath                 |
| `assets/portfolio-size-overrides.css`                   | Layout sizing and responsive overrides                          |
| `assets/reference-effects.js`                           | Background, scroll progress, card motion, and skill-bar effects |
| `project-docs/`                                         | Technical PDFs for selected projects                            |
| `docs/PROJECTS.md`                                      | Project purpose, implementation, relevance, and scope notes     |
| `Saragadam_Kalyan_AI_Engineer_Resume.pdf`               | Downloadable résumé                                             |
| `projects/`, `videos/`, `certificates/`                 | Portfolio media and credentials                                 |

## Build and hosting

From `source/`, create the production build with:

```bash
npm ci
npm run build
```

This root-based output is used by Vercel, Cloudflare Pages, and Firebase Hosting. GitHub Pages needs the repository path in its asset URLs; create that bundle with:

```bash
npx vite build --mode github-pages
```

Publish those generated files at the repository root for GitHub Pages.

| Host             | URL                                                                                     |
| ---------------- | --------------------------------------------------------------------------------------- |
| Vercel           | [skalyan-portfolio.vercel.app](https://skalyan-portfolio.vercel.app/)                   |
| Cloudflare Pages | [master.skalyan-portfolio.pages.dev](https://master.skalyan-portfolio.pages.dev/)       |
| GitHub Pages     | [kalyan870.github.io/skalyan-portfolio](https://kalyan870.github.io/skalyan-portfolio/) |
| Firebase Hosting | [skalyan-portfolio.web.app](https://skalyan-portfolio.web.app/)                         |

Hosting credentials and local provider state stay outside the published bundle. Never commit tokens or `.env` files.

## Local preview

From the repository root, preview the GitHub Pages bundle with:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. To run the editable app during development, use `npm run dev` from `source/`.
