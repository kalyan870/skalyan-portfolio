import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "index.html",
  "LICENSE",
  "source/eslint.config.mjs",
  ".github/workflows/codeql.yml",
  ".github/workflows/secret-scan.yml",
  ".github/workflows/update-repositories.yml",
  "CONTRIBUTING.md",
  "public/llms.txt",
  "public/robots.txt",
  "public/sitemap.xml",
  "public/favicon.svg",
  "public/og-image.png",
  "og-image.png",
  "favicon.svg",
  "manifest.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "resume.html",
  "docs/site/index.html",
  "scripts/update-github-repos.mjs",
  "tests/portfolio-data.test.mjs",
  "Saragadam_Kalyan_AI_Engineer_Resume.pdf",
  "docs/ARCHITECTURE.md",
  "docs/PROJECTS.md",
  "source/package.json",
  "source/src/main.tsx",
  "source/index.html",
  "source/public/resume.html",
  "source/public/manifest.webmanifest",
  "source/public/og-image.png",
  "source/public/docs/site/index.html",
  "source/public/docs/PROJECTS.md",
  "source/public/docs/ARCHITECTURE.md",
  "screenshots/home-desktop.png",
  "screenshots/home-dark.png",
  "screenshots/projects-desktop.png",
  "screenshots/home-mobile.png",
  "screenshots/docs-index.png",
  "screenshots/resume-viewer.png",
  "project-docs/aura-ai-receptionist.pdf",
  "project-docs/nexus-ai-customer-support.pdf",
  "project-docs/enterprise-rag-system.pdf",
  "project-docs/interviewiq-ai.pdf",
  "project-docs/multimodal-voice-assistant.pdf",
  "project-docs/local-slm-ollama-lab.pdf",
  "project-docs/pca-ann-face-recognition.pdf",
  "project-docs/django-fetch-guard.pdf",
];

const missing = required.filter((path) => !existsSync(join(root, path)));
if (missing.length) {
  console.error(
    `Portfolio audit failed. Missing required files:\n- ${missing.join("\n- ")}`,
  );
  process.exit(1);
}

const html = readFileSync(join(root, "index.html"), "utf8");
for (const meta of ['property="og:image"', 'name="twitter:card"']) {
  if (!html.includes(meta)) {
    console.error(`Portfolio audit failed. Root page is missing ${meta}.`);
    process.exit(1);
  }
}
const assetRefs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((ref) => ref.startsWith("assets/"));
const brokenAssets = assetRefs.filter((ref) => !existsSync(join(root, ref)));
if (brokenAssets.length) {
  console.error(
    `Portfolio audit failed. Broken root asset references:\n- ${brokenAssets.join("\n- ")}`,
  );
  process.exit(1);
}

const projectNotes = readFileSync(join(root, "docs/PROJECTS.md"), "utf8");
const pdfCount = (projectNotes.match(/Technical PDF/g) ?? []).length;
if (pdfCount < 8) {
  console.error(
    `Portfolio audit failed. Expected documentation links for 8 projects; found ${pdfCount}.`,
  );
  process.exit(1);
}

const markdownFiles = [];
const excludedDirectories = new Set([
  ".git",
  "node_modules",
  "dist",
  ".firebase",
  ".vercel",
  ".netlify",
]);
const collectMarkdown = (directory) => {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && excludedDirectories.has(entry.name)) continue;
    const path = join(directory, entry.name);
    if (entry.isDirectory()) collectMarkdown(path);
    else if (entry.isFile() && entry.name.endsWith(".md"))
      markdownFiles.push(path);
  }
};
collectMarkdown(root);

const brokenMarkdownLinks = [];
for (const markdownFile of markdownFiles) {
  const markdown = readFileSync(markdownFile, "utf8");
  for (const [, destination] of markdown.matchAll(
    /!??\[[^\]]*\]\(([^)]+)\)/g,
  )) {
    const target = destination.trim().split(/\s+/, 1)[0].replace(/^<|>$/g, "");
    if (!target || /^(?:[a-z]+:|\/\/|#)/i.test(target)) continue;
    const localPath = decodeURIComponent(target.split(/[?#]/, 1)[0]);
    const resolved = localPath.startsWith("/")
      ? join(root, localPath.slice(1))
      : resolve(dirname(markdownFile), localPath);
    if (!existsSync(resolved))
      brokenMarkdownLinks.push(
        `${markdownFile.slice(root.length + 1)} -> ${target}`,
      );
  }
}
if (brokenMarkdownLinks.length) {
  console.error(
    `Portfolio audit failed. Broken local Markdown links:\n- ${brokenMarkdownLinks.join("\n- ")}`,
  );
  process.exit(1);
}

console.log(
  `Portfolio audit passed: ${required.length} required files, ${assetRefs.length} root asset references, ${pdfCount} project documentation links, ${markdownFiles.length} Markdown files with valid local links.`,
);
