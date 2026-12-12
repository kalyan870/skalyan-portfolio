# Portfolio Application Source

This directory contains the editable React + TypeScript application used to generate the static portfolio bundle in the repository root. It includes the source components, content data, media, technical project PDFs, and current résumé.

## Requirements

- Node.js 20 or newer
- npm

## Commands

| Command                | Purpose                                                       |
| ---------------------- | ------------------------------------------------------------- |
| `npm ci`               | Install the exact locked dependencies                         |
| `npm run dev`          | Start the Vite development server                             |
| `npm run build`        | Type-check and build the application                          |
| `npm run preview`      | Preview the built app locally                                 |
| `npm run audit`        | Check required repository files and local documentation links |
| `npm test`             | Run project-data and repository regression tests              |
| `npm run format:check` | Check docs and repository configuration formatting            |

From the repository root, lint maintenance scripts and regression tests with `source/node_modules/.bin/eslint --config source/eslint.config.mjs scripts/*.mjs tests/*.test.mjs`.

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

## Repository conventions

- Keep portfolio claims and skill listings grounded in project code, project PDFs, or verified profile details.
- Do not add API keys, `.env` files, personal data, local provider state, or generated dependency/build folders.
- Update the root static bundle only when intentionally preparing a hosting release; source builds are separate from the live bundle.
- See the repository's [contribution guide](../CONTRIBUTING.md) and [security policy](../SECURITY.md).
