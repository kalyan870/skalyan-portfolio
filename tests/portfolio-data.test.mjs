import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const projects = readFileSync(
  resolve(root, "source/src/data/projectsData.ts"),
  "utf8",
);
const skills = readFileSync(
  resolve(root, "source/src/data/skillsData.ts"),
  "utf8",
);
const notes = readFileSync(resolve(root, "docs/PROJECTS.md"), "utf8");

test("featured projects have unique ids and source repositories", () => {
  const ids = [...projects.matchAll(/^    id: '([^']+)'/gm)].map(
    (match) => match[1],
  );
  const urls = [...projects.matchAll(/^    githubUrl: '([^']+)'/gm)].map(
    (match) => match[1],
  );

  assert.equal(
    ids.length,
    13,
    "keep the 13 selected portfolio projects documented in source",
  );
  assert.equal(new Set(ids).size, ids.length, "project ids must be unique");
  assert.equal(
    urls.length,
    ids.length,
    "every project needs a source repository",
  );
  assert.equal(
    new Set(urls).size,
    urls.length,
    "source repositories should not be duplicated",
  );
  assert.ok(urls.every((url) => url.startsWith("https://github.com/")));
});

test("every featured project includes substantive summary and technology data", () => {
  const blocks = projects.split(/^  \{/m).slice(1);
  assert.equal(blocks.length, 13);
  for (const block of blocks) {
    assert.match(
      block,
      /summary: '.{25,}/,
      "project summaries should explain what the project does",
    );
    assert.match(
      block,
      /techStack: \[[^\]]+\]/,
      "each project should identify its technologies",
    );
  }
});

test("project skills and technical write-ups are represented", () => {
  for (const category of [
    "AI / LLM",
    "LLM Ops",
    "Languages",
    "Frontend",
    "Backend",
    "Databases",
    "DevOps",
    "Vision / ML",
  ]) {
    assert.ok(
      skills.includes(`title: '${category}'`),
      `missing skills group: ${category}`,
    );
  }
  assert.equal(
    (notes.match(/^## /gm) ?? []).length,
    8,
    "keep eight expanded project write-ups",
  );
});
