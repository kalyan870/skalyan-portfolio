import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const required = [
  'index.html',
  'Saragadam_Kalyan_AI_Engineer_Resume.pdf',
  'docs/ARCHITECTURE.md',
  'docs/PROJECTS.md',
  'source/package.json',
  'source/src/main.tsx',
  'source/index.html',
  'screenshots/home-desktop.png',
  'screenshots/home-dark.png',
  'screenshots/projects-desktop.png',
  'screenshots/home-mobile.png',
  'project-docs/aura-ai-receptionist.pdf',
  'project-docs/nexus-ai-customer-support.pdf',
  'project-docs/enterprise-rag-system.pdf',
  'project-docs/interviewiq-ai.pdf',
  'project-docs/multimodal-voice-assistant.pdf',
  'project-docs/local-slm-ollama-lab.pdf',
  'project-docs/pca-ann-face-recognition.pdf',
  'project-docs/django-fetch-guard.pdf',
];

const missing = required.filter((path) => !existsSync(join(root, path)));
if (missing.length) {
  console.error(`Portfolio audit failed. Missing required files:\n- ${missing.join('\n- ')}`);
  process.exit(1);
}

const html = readFileSync(join(root, 'index.html'), 'utf8');
const assetRefs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((ref) => ref.startsWith('assets/'));
const brokenAssets = assetRefs.filter((ref) => !existsSync(join(root, ref)));
if (brokenAssets.length) {
  console.error(`Portfolio audit failed. Broken root asset references:\n- ${brokenAssets.join('\n- ')}`);
  process.exit(1);
}

const projectNotes = readFileSync(join(root, 'docs/PROJECTS.md'), 'utf8');
const pdfCount = (projectNotes.match(/Technical PDF/g) ?? []).length;
if (pdfCount < 8) {
  console.error(`Portfolio audit failed. Expected documentation links for 8 projects; found ${pdfCount}.`);
  process.exit(1);
}

console.log(`Portfolio audit passed: ${required.length} required files, ${assetRefs.length} root asset references, ${pdfCount} project documentation links.`);
