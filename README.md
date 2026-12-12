# Saragadam Kalyan — AI & Full-Stack Developer

Personal portfolio for my B.Tech Computer Science journey, selected projects, technical skills, and résumé.

[![Build and repository audit](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/build-portfolio.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/build-portfolio.yml)
[![CodeQL](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/codeql.yml)
[![Secret scan](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/secret-scan.yml/badge.svg)](https://github.com/kalyan870/skalyan-portfolio/actions/workflows/secret-scan.yml)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white) ![License](https://img.shields.io/badge/License-MIT-8B5CF6)

<p align="center">
  <img src="screenshots/home-desktop.png" alt="Portfolio homepage in light theme" width="49%" />
  <img src="screenshots/home-dark.png" alt="Portfolio homepage in dark theme" width="49%" />
</p>

<p align="center">
  <img src="screenshots/projects-desktop.png" alt="Featured project cards on desktop" width="68%" />
  <img src="screenshots/home-mobile.png" alt="Portfolio homepage on mobile" width="26%" />
</p>

<p align="center">
  <a href="https://skalyan-portfolio.vercel.app/"><strong>Open Portfolio</strong></a> ·
  <a href="https://skalyan-portfolio.vercel.app/Saragadam_Kalyan_AI_Engineer_Resume.pdf">Download Résumé</a> ·
  <a href="https://github.com/kalyan870">GitHub Profile</a> ·
  <a href="https://www.linkedin.com/in/kalyan870/">LinkedIn</a>
</p>

## Overview

I’m a B.Tech CSE student at Vignan’s Institute of Information Technology (2028), building practical AI and full-stack applications. My work explores LLM and RAG applications, agent workflows, local language models, computer vision, and web development.

This repository contains the editable React + TypeScript application under [`source/`](source/README.md) and the static production bundle in the repository root, alongside project documentation PDFs, résumé, and visual assets.

## What’s on the site

- **About and experience** — my current focus and development journey.
- **Selected projects** — project summaries, technology highlights, source links where available, and downloadable technical documentation.
- **Skills** — grouped technical skills represented in my projects.
- **Résumé and certificates** — downloadable résumé and selected credentials.
- **Responsive interface** — mobile-friendly layouts, theme controls, subtle motion, and reduced-motion support.

## Screenshots

These captures come from the published static bundle. The mobile page was checked at a 390 px viewport width.

| Light theme                          | Dark theme                        | Project section                          | Mobile                              |
| ------------------------------------ | --------------------------------- | ---------------------------------------- | ----------------------------------- |
| [Open](screenshots/home-desktop.png) | [Open](screenshots/home-dark.png) | [Open](screenshots/projects-desktop.png) | [Open](screenshots/home-mobile.png) |

| Project documentation                                      | Résumé viewer                                   |
| ---------------------------------------------------------- | ----------------------------------------------- |
| ![Project documentation index](screenshots/docs-index.png) | ![Résumé viewer](screenshots/resume-viewer.png) |

## Portfolio highlights

- **13 project cards** on the site; this repo includes detailed documentation and PDFs for eight selected projects.
- **Eight project technical PDFs** with implementation notes and source-repository links.
- **Eight skills groups** covering AI/LLM, LLM Ops, languages, frontend, backend, databases, DevOps, and vision/ML.
- **Four live static deployments** serving the portfolio and résumé.

## Featured projects

The portfolio currently presents 13 project cards. This repository includes technical PDFs and expanded write-ups for the eight projects listed below.

| Project                           | Focus                                                           | Documentation                                      | Source                                                                     |
| --------------------------------- | --------------------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------- |
| AURA AI Receptionist              | Visitor check-in, appointments, and staff operations            | [PDF](project-docs/aura-ai-receptionist.pdf)       | [Repository](https://github.com/kalyan870/aura-ai-receptionist)            |
| NEXUS AI Customer Support         | Multi-persona support with ticket escalation                    | [PDF](project-docs/nexus-ai-customer-support.pdf)  | [Repository](https://github.com/kalyan870/nexus-ai-customer-super-chatbot) |
| Enterprise RAG System             | Retrieval-augmented document question answering                 | [PDF](project-docs/enterprise-rag-system.pdf)      | [Repository](https://github.com/kalyan870/rag-system)                      |
| InterviewIQ AI                    | AI-assisted interview preparation                               | [PDF](project-docs/interviewiq-ai.pdf)             | [Repository](https://github.com/kalyan870/interviewiq-ai)                  |
| Multimodal Voice Assistant        | Text and audio assistant with optional speech and LLM providers | [PDF](project-docs/multimodal-voice-assistant.pdf) | [Repository](https://github.com/kalyan870/realtime-multimodal-app)         |
| Local SLM Ollama Lab              | Local language model experimentation                            | [PDF](project-docs/local-slm-ollama-lab.pdf)       | [Repository](https://github.com/kalyan870/local-slm-ollama-lab)            |
| Face Recognition with PCA and ANN | Eigenfaces and neural-network classification                    | [PDF](project-docs/pca-ann-face-recognition.pdf)   | [Repository](https://github.com/kalyan870/FaceRecognition-PCA-ANN)         |
| django-fetch-guard                | Safer Django ORM fetch contracts                                | [PDF](project-docs/django-fetch-guard.pdf)         | [Repository](https://github.com/kalyan870/django-fetch-guard)              |

See [project notes](docs/PROJECTS.md) for each project's purpose, implementation, real-world relevance, and scope. [Portfolio architecture and deployment notes](docs/ARCHITECTURE.md) describe this repository and its hosting setup.

## Technology

| Layer          | Tools                                                             |
| -------------- | ----------------------------------------------------------------- |
| Application    | React 18 · TypeScript · Vite 5                                    |
| UI and styling | Tailwind CSS 3 · CSS · Lucide                                     |
| Motion and 3D  | GSAP · Framer Motion · Lenis · Three.js · React Three Fiber       |
| Project areas  | Python · FastAPI · Django · LLMs · RAG · Ollama · Computer Vision |

Technologies vary by project; see each repository and its documentation for the specific implementation.

## Automated checks and maintenance

GitHub Actions runs project-data regression tests, ESLint on the repository scripts, Prettier checks on repository docs and configuration, a required-file/link audit, and a production Vite build. Separate CodeQL and Gitleaks workflows scan code and history for security issues and exposed secrets. Dependabot proposes dependency and GitHub Actions updates. A weekly workflow refreshes public GitHub repository metadata by opening a reviewable pull request; it does not auto-merge changes.

## Run the portfolio bundle locally

The repository root is the published static bundle. To run the editable application, use the Vite project in `source/`:

```bash
cd source
npm ci
npm run dev
```

To preview the static bundle in the repository root without Vite, run `python -m http.server 8000` from the root and open [http://localhost:8000](http://localhost:8000).

## Repository layout

```text
assets/          Compiled styles, scripts, and portfolio media
certificates/    Certificate and credential graphics
project-docs/    Technical PDFs for the featured projects
docs/            Project summaries and portfolio architecture
SECURITY.md      Private reporting instructions
projects/        Project images and demo media
source/          React + TypeScript application and public assets
videos/          Portfolio video and poster assets
index.html       Static portfolio entry point
Saragadam_Kalyan_AI_Engineer_Resume.pdf
                 Downloadable résumé
```

## Documentation

- [Application source and developer setup](source/README.md)
- [Featured project notes](docs/PROJECTS.md)
- [Portfolio architecture and deployment](docs/ARCHITECTURE.md)
- [Security policy](SECURITY.md)
- [Contribution guide](CONTRIBUTING.md)
- [License](LICENSE)
- [Crawler guidance](public/llms.txt) · [Sitemap](public/sitemap.xml)
- [Dependency update policy](.github/dependabot.yml)
- [Project documentation index](docs/site/index.html)
- [In-browser résumé](resume.html)
- [Social preview image](public/og-image.png)
- [Weekly repository refresh workflow](.github/workflows/update-repositories.yml)

## Live deployments

- [Vercel](https://skalyan-portfolio.vercel.app/)
- [Cloudflare Pages](https://master.skalyan-portfolio.pages.dev/)
- [GitHub Pages](https://kalyan870.github.io/skalyan-portfolio/)
- [Firebase Hosting](https://skalyan-portfolio.web.app/)

View the [résumé in your browser](https://skalyan-portfolio.vercel.app/resume.html) or [download the PDF](https://skalyan-portfolio.vercel.app/Saragadam_Kalyan_AI_Engineer_Resume.pdf).

The four deployment URLs were opened and their page content rendered successfully during this update.

## Connect

- **Email:** [saragadamkalyan068@gmail.com](mailto:saragadamkalyan068@gmail.com)
- **LinkedIn:** [linkedin.com/in/kalyan870](https://www.linkedin.com/in/kalyan870/)
- **GitHub:** [github.com/kalyan870](https://github.com/kalyan870)

## License

The portfolio source and repository documentation use the [MIT License](LICENSE). Personal and third-party assets, including photographs, certificates, résumé, and project documents, remain with their respective owners. Individual project repositories keep their own licenses.
