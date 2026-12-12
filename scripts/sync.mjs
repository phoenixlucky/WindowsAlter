/**
 * 从 GitHub API 同步版本、Star 和更新时间。
 *
 * 用法：
 *   node scripts/sync.mjs
 *   GITHUB_TOKEN=ghp_xxx node scripts/sync.mjs   # 可选，避免 API 限流
 *
 * 数据源：data/apps.json
 * 生成文件：assets/js/apps.js
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(root, "data", "apps.json");
const outPath = path.join(root, "assets", "js", "apps.js");

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "WindowsAlter-Metadata-Sync",
  "X-GitHub-Api-Version": "2022-11-28",
};
if (token) headers.Authorization = `Bearer ${token}`;

async function gh(url, { allow404 = false } = {}) {
  const res = await fetch(url, { headers });
  if (allow404 && res.status === 404) return null;
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText} · ${url}\n${body.slice(0, 240)}`);
  }
  return res.json();
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await fn(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker())
  );
  return results;
}

async function syncApp(app) {
  const base = `https://api.github.com/repos/${app.repo}`;
  const repo = await gh(base);

  const release = await gh(`${base}/releases/latest`, { allow404: true });

  let version = "main";
  let versionSource = "branch";
  let publishedAt = null;

  if (release?.tag_name) {
    version = release.tag_name;
    versionSource = "release";
    publishedAt = release.published_at || null;
  } else {
    const tags = await gh(`${base}/tags?per_page=1`);
    if (Array.isArray(tags) && tags[0]?.name) {
      version = tags[0].name;
      versionSource = "tag";
    }
  }

  return {
    ...app,
    stars: repo.stargazers_count ?? app.stars ?? 0,
    version,
    versionSource,
    publishedAt,
    updatedAt: repo.pushed_at || app.updatedAt || null,
    language: repo.language || app.language || "",
    archived: Boolean(repo.archived),
  };
}

function buildFile(meta, categories, apps) {
  return `/* 由 scripts/sync.mjs 自动生成，请勿直接编辑。
 * 修改软件信息请编辑 data/apps.json，然后运行 npm run sync。
 * 同步时间：${meta.syncedAt}
 */

const META = ${JSON.stringify(meta, null, 2)};

const CATEGORIES = ${JSON.stringify(categories, null, 2)};

const APPS = ${JSON.stringify(apps, null, 2)};
`;
}

async function main() {
  const raw = JSON.parse(await readFile(dataPath, "utf8"));
  const categories = raw.categories;
  const apps = raw.apps;

  console.log(`\n同步 ${apps.length} 个 GitHub 仓库…${token ? "（已使用 Token）" : "（未使用 Token）"}\n`);

  let failed = 0;
  const synced = await mapLimit(apps, 4, async (app) => {
    try {
      const result = await syncApp(app);
      console.log(
        `  ✓ ${app.name.padEnd(18)} ${String(result.version).padEnd(10)} ${result.updatedAt || "-"}  ★ ${result.stars}`
      );
      return result;
    } catch (error) {
      failed += 1;
      console.warn(`  ! ${app.name} 同步失败，保留旧数据：${error.message.split("\n")[0]}`);
      return app;
    }
  });

  const meta = {
    syncedAt: new Date().toISOString(),
    source: "github-api",
  };

  await writeFile(dataPath, `${JSON.stringify({ ...raw, apps: synced }, null, 2)}\n`, "utf8");
  await writeFile(outPath, buildFile(meta, categories, synced), "utf8");

  console.log(`\n完成：${synced.length - failed} 成功，${failed} 失败`);
  console.log(`已写入 ${path.relative(root, dataPath)} 与 ${path.relative(root, outPath)}\n`);
}

main().catch((error) => {
  console.error("\n同步失败：", error);
  process.exitCode = 1;
});
