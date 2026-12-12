# Portfolio Application Source

This directory contains the editable React + TypeScript application used to generate the static portfolio bundle in the repository root. It includes the source components, content data, media, technical project PDFs, and current résumé.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Vite prints the local URL after startup.

## Build and preview

```bash
npm run build
npm run preview
```

The build runs TypeScript project checks and creates a static site in `dist/`. For a GitHub Pages base path, build with `npm run build -- --mode github-pages`.

## Content and assets

- `src/components/` — page sections and interactive components
- `src/data/` — project, skill, and article content
- `src/styles/` — global styles and section styling
- `public/project-docs/` — technical project PDFs
- `public/Saragadam_Kalyan_AI_Engineer_Resume.pdf` — current downloadable résumé

The repository root remains the already-published static bundle; `source/dist/` is generated locally and is not committed.
