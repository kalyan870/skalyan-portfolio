import { writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};
if (process.env.GITHUB_TOKEN)
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const repositories = [];
for (let page = 1; ; page += 1) {
  const response = await fetch(
    `https://api.github.com/users/kalyan870/repos?per_page=100&page=${page}&sort=updated`,
    { headers },
  );
  if (!response.ok)
    throw new Error(
      `GitHub API returned ${response.status} for repository page ${page}`,
    );
  const batch = await response.json();
  repositories.push(...batch);
  if (batch.length < 100) break;
}

const json = `${JSON.stringify(repositories, null, 2)}\n`;
for (const path of ["github_repos.json", "source/public/github_repos.json"]) {
  await writeFile(resolve(root, path), json);
}
console.log(
  `Refreshed ${repositories.length} public repositories for @kalyan870.`,
);
