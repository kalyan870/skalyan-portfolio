# Portfolio Architecture

## Delivery model

This repository is the static deployment bundle for the portfolio. It contains the HTML entry point, compiled application assets, résumé, project documentation, and media. The application source project is maintained separately from this hosting bundle.

```mermaid
flowchart LR
  Visitor[Visitor browser] --> Host[Static hosting]
  Host --> Entry[index.html]
  Entry --> App[Compiled app in assets]
  App --> Style[Portfolio styles and visual effects]
  App --> Media[Images and project demos]
  App --> Docs[Project PDFs and résumé]
```

There is no server-side application in this repository. Portfolio pages and documents are delivered as static files. Any behavior that depends on a project backend is described in that project's source repository or technical PDF.

## Important paths

| Path | Role |
| --- | --- |
| `index.html` | Page entry point and static site wiring |
| `assets/index-*.js` | Compiled portfolio application |
| `assets/index-*.css` | Compiled application styling |
| `assets/portfolio-size-overrides.css` | Layout sizing and responsive overrides |
| `assets/reference-effects.js` | Ambient background, scroll progress, card motion, and skill-bar effects |
| `project-docs/` | Technical documentation PDFs for featured projects |
| `Saragadam_Kalyan_AI_Engineer_Resume.pdf` | Current downloadable résumé |
| `projects/`, `videos/`, `certificates/` | Portfolio project media and credentials |

## Hosting

The same static bundle is published to:

- GitHub Pages: `kalyan870.github.io/skalyan-portfolio`
- Cloudflare Pages: `master.skalyan-portfolio.pages.dev`
- Vercel: `skalyan-portfolio.vercel.app`
- Firebase Hosting: `skalyan-portfolio.web.app`

Provider configuration and deployment credentials are kept outside the site bundle. Do not commit tokens, `.env` files, local provider state, or account configuration exports.

## Local preview

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`. This previews the published bundle; it is not a source-development server.
