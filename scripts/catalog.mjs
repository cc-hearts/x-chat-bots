import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES, validateRepository } from "./validate.mjs";

function compareText(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function escapeCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function renderMarkdown(catalog) {
  const lines = [
    "# Bot 目录",
    "",
    "此文件由 `scripts/catalog.mjs` 自动生成，请勿手工修改。",
    "",
  ];

  if (catalog.categories.length === 0) {
    lines.push("暂无 Bot。", "");
    return lines.join("\n");
  }

  for (const category of catalog.categories) {
    lines.push(
      `## ${category.name}`,
      "",
      "| Bot | 简介 | 标签 | 版本 |",
      "| --- | --- | --- | --- |",
    );

    for (const bot of category.bots) {
      lines.push(
        `| [${escapeCell(bot.name)}](./${bot.id}/bot.json) | ${escapeCell(bot.summary)} | ${escapeCell(bot.tags.join(", "))} | ${escapeCell(bot.version)} |`,
      );
    }

    lines.push("");
  }

  return lines.join("\n");
}

export function buildCatalog(rootDir) {
  const result = validateRepository(rootDir);

  if (result.errors.length > 0) {
    const details = result.errors
      .map((error) => `${error.path}: ${error.message}`)
      .join("\n");
    throw new Error(`校验失败：\n${details}`);
  }

  const categories = CATEGORIES.map((category) => ({
    id: category.id,
    name: category.name,
    nameEn: category.nameEn,
    bots: result.bots
      .filter((bot) => bot.metadata.category === category.id)
      .map((bot) => ({
        id: bot.metadata.id,
        name: bot.metadata.name,
        nameEn: bot.metadata.nameEn,
        summary: bot.metadata.summary,
        summaryEn: bot.metadata.summaryEn,
        path: `bots/${bot.dirName}`,
        tags: [...bot.metadata.tags],
        language: bot.metadata.language,
        version: bot.metadata.version,
      }))
      .sort((a, b) => compareText(a.name, b.name) || compareText(a.id, b.id)),
  })).filter((category) => category.bots.length > 0);

  const appCategories = CATEGORIES.map((category) => ({
    id: category.id,
    name: category.name,
    nameEn: category.nameEn,
    bots: result.bots
      .filter((bot) => bot.metadata.category === category.id)
      .map((bot) => ({
        id: bot.metadata.id,
        name: bot.metadata.name,
        nameEn: bot.metadata.nameEn,
        summary: bot.metadata.summary,
        summaryEn: bot.metadata.summaryEn,
        category: category.id,
        categoryName: category.name,
        categoryNameEn: category.nameEn,
        path: `bots/${bot.dirName}`,
        tags: [...bot.metadata.tags],
        language: bot.metadata.language,
        version: bot.metadata.version,
        soul: bot.metadata.soul,
        soulEn: bot.metadata.soulEn,
      }))
      .sort((a, b) => compareText(a.name, b.name) || compareText(a.id, b.id)),
  })).filter((category) => category.bots.length > 0);

  const catalog = {
    schemaVersion: 1,
    generatedFrom: "bots",
    categories,
  };

  const appData = {
    schemaVersion: 1,
    generatedFrom: "bots",
    categories: appCategories,
  };

  const sources = result.bots.map((bot) => ({
    id: bot.metadata.id,
    content: readFileSync(join(bot.dirPath, "bot.json"), "utf8"),
  }));

  return {
    catalog,
    markdown: renderMarkdown(catalog),
    appData,
    sources,
  };
}

export function outputFiles(rootDir, generated) {
  const catalogContent = `${JSON.stringify(generated.catalog, null, 2)}\n`;
  const files = [
    {
      path: "catalog.json",
      filePath: join(rootDir, "catalog.json"),
      content: catalogContent,
    },
    {
      path: "bots/README.md",
      filePath: join(rootDir, "bots", "README.md"),
      content: generated.markdown,
    },
    {
      path: "app/data/bots.json",
      filePath: join(rootDir, "app", "data", "bots.json"),
      content: `${JSON.stringify(generated.appData, null, 2)}\n`,
    },
    {
      path: "app/public/catalog.json",
      filePath: join(rootDir, "app", "public", "catalog.json"),
      content: catalogContent,
    },
  ];

  for (const source of generated.sources) {
    files.push({
      path: `app/public/bots/${source.id}/bot.json`,
      filePath: join(rootDir, "app", "public", "bots", source.id, "bot.json"),
      content: source.content,
    });
  }

  return files;
}

export function writeAtomic(filePath, content) {
  mkdirSync(dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.tmp-${process.pid}`;

  try {
    writeFileSync(tempPath, content, "utf8");
    renameSync(tempPath, filePath);
  } catch (error) {
    rmSync(tempPath, { force: true });
    throw error;
  }
}

export function checkCatalog(rootDir) {
  const generated = buildCatalog(rootDir);

  return outputFiles(rootDir, generated)
    .filter((file) => !existsSync(file.filePath) || readFileSync(file.filePath, "utf8") !== file.content)
    .map((file) => ({ path: file.path }));
}

function main() {
  const args = process.argv.slice(2);
  const check = args.includes("--check");
  const rootArg = args.find((arg) => arg !== "--check");
  const rootDir = rootArg ? resolve(rootArg) : process.cwd();

  try {
    if (check) {
      const stale = checkCatalog(rootDir);
      if (stale.length > 0) {
        console.error(`目录产物已过期：${stale.map((item) => item.path).join("、")}`);
        console.error("请运行 node scripts/catalog.mjs 后重新提交。");
        process.exitCode = 1;
        return;
      }
      console.log("目录产物是最新的。");
      return;
    }

    const generated = buildCatalog(rootDir);
    for (const file of outputFiles(rootDir, generated)) {
      writeAtomic(file.filePath, file.content);
    }
    console.log(`已生成目录：${generated.catalog.categories.length} 个分类。`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
