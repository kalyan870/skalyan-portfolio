# Saragadam Kalyan · AI & Full-Stack Developer

<!-- live-demo:start -->
[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Open_App-087F6D?style=for-the-badge)](https://skalyan-portfolio.vercel.app/)

🌐 **Live App:** [https://skalyan-portfolio.vercel.app/](https://skalyan-portfolio.vercel.app/)

<!-- live-demo:end -->


Personal portfolio and résumé for my B.Tech Computer Science journey. I build practical AI and full-stack projects while developing my skills in LLM applications, retrieval-augmented generation, agent workflows, computer vision, and web development.

[![Build and repository audit](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/build-portfolio.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/build-portfolio.yml)
[![CodeQL](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/codeql.yml)
[![Secret scan](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/secret-scan.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/secret-scan.yml)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-8B5CF6)

<p align="center">
  <img src="screenshots/home-dark.png" alt="Portfolio homepage in dark theme" width="62%" />
</p>

<p align="center">
  <a href="https://skalyan-portfolio.vercel.app/"><strong>Open Portfolio</strong></a> ·
  <a href="https://skalyan-portfolio.vercel.app/Saragadam_Kalyan_AI_Engineer_Resume.pdf">Download Résumé</a> ·
  <a href="https://github.com/kalyan870">GitHub</a> ·
  <a href="https://www.linkedin.com/in/kalyan870/">LinkedIn</a>
</p>

## Live preview

![Live screenshot of Saragadam Kalyan · AI & Full-Stack Developer](docs/screenshots/live-preview.png)

[Open the live app →](https://skalyan-portfolio.vercel.app/)

## About

I’m a B.Tech CSE student at Vignan’s Institute of Information Technology, expected to graduate in 2028. This portfolio presents my background, experience, technical skills, selected project work, certificates, and résumé. Project cards link to their source repositories and technical documentation where available.

## What’s included

- Responsive portfolio with light and dark themes, accessible navigation, reduced-motion support, and subtle interface motion.
- Thirteen project cards with source links and eight detailed technical PDFs.
- Eight evidence-based skill groups spanning AI/LLM, LLM Ops, languages, frontend, backend, databases, DevOps, and vision/ML.
- Résumé page, downloadable résumé PDF, certificates, project media, and a project documentation index.

## Screenshots

| Light theme                                  | Dark theme                               | Project gallery                                      | Mobile                                        |
| -------------------------------------------- | ---------------------------------------- | ---------------------------------------------------- | --------------------------------------------- |
| ![Light theme](screenshots/home-desktop.png) | ![Dark theme](screenshots/home-dark.png) | ![Project gallery](screenshots/projects-desktop.png) | ![Mobile layout](screenshots/home-mobile.png) |

More captures: [project documentation](screenshots/docs-index.png) · [résumé viewer](screenshots/resume-viewer.png).

## Technology

| Area                | Technologies                                                |
| ------------------- | ----------------------------------------------------------- |
| Portfolio app       | React 18, TypeScript, Vite                                  |
| UI                  | Tailwind CSS, CSS, Lucide                                   |
| Motion and graphics | GSAP, Framer Motion, Lenis, Three.js, React Three Fiber     |
| Project work        | Python, FastAPI, Django, LLMs, RAG, Ollama, computer vision |

Each project uses its own stack; see the linked repository and technical notes for implementation details.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
cd source
npm ci
npm run dev
```

Useful commands from `source/`:

| Command                | Purpose                                              |
| ---------------------- | ---------------------------------------------------- |
| `npm run build`        | Type-check and build the production app into `dist/` |
| `npm run preview`      | Preview the production build locally                 |
| `npm run audit`        | Check required files and documentation links         |
| `npm test`             | Run project-data and repository regression checks    |
| `npm run format:check` | Check repository formatting                          |

## Repository map

```text
source/          Editable React + TypeScript application
docs/            Architecture and project implementation notes
project-docs/    Technical PDFs for selected projects
screenshots/     Portfolio, project, and résumé captures
projects/        Project images and demos
videos/          Portfolio and project media
certificates/    Credential images
assets/          Published bundle assets and visual effects
resume.html      Résumé viewer
```

The project gallery remains on the site. Its source links and technical write-ups live with the relevant project repositories and in [`docs/PROJECTS.md`](docs/PROJECTS.md); the README stays focused on the portfolio repo itself.

## Documentation and security

- [Application setup](source/README.md)
- [Architecture and deployment](docs/ARCHITECTURE.md)
- [Project implementation notes](docs/PROJECTS.md)
- [Project documentation index](docs/site/index.html)
- [Security policy](SECURITY.md)
- [Contribution guide](CONTRIBUTING.md)
- [License](LICENSE)

GitHub Actions runs the app build, repository audit, CodeQL analysis, and secret scanning. Dependabot checks dependencies, and a weekly workflow proposes repository-metadata updates for review.

## Deployments

- [Vercel](https://skalyan-portfolio.vercel.app/)
- [Cloudflare Pages](https://master.skalyan-portfolio.pages.dev/)
- [GitHub Pages](https://kalyan870.github.io/skalyan-portfolio/)
- [Firebase Hosting](https://skalyan-portfolio.web.app/)

## Contact

- Email: [saragadamkalyan068@gmail.com](mailto:saragadamkalyan068@gmail.com)
- LinkedIn: [linkedin.com/in/kalyan870](https://www.linkedin.com/in/kalyan870/)
- GitHub: [github.com/kalyan870](https://github.com/kalyan870)

## License

The portfolio source uses the [MIT License](LICENSE). Personal and third-party assets, including photos, certificates, résumé, and project documents, remain with their respective owners. Individual project repositories retain their own licenses.
