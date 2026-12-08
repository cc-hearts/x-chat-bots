import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const CATEGORIES = Object.freeze([
  { id: "engineering", name: "工程开发", nameEn: "Engineering" },
  { id: "writing", name: "技术写作", nameEn: "Technical Writing" },
  { id: "product", name: "产品规划", nameEn: "Product Planning" },
  { id: "data", name: "数据分析", nameEn: "Data Analysis" },
  { id: "content", name: "内容创作", nameEn: "Content Creation" },
  { id: "productivity", name: "日常事务", nameEn: "Productivity" },
]);

export const REQUIRED_SOUL_HEADINGS = Object.freeze([
  "角色定位",
  "核心职责",
  "工作方式",
  "边界与原则",
  "不负责的范围",
  "输出格式",
]);

export const REQUIRED_SOUL_EN_HEADINGS = Object.freeze([
  "Role",
  "Core Responsibilities",
  "Working Style",
  "Boundaries and Principles",
  "Out of Scope",
  "Output Format",
]);

const CATEGORY_IDS = new Set(CATEGORIES.map((category) => category.id));
const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const BCP_47 = /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/;
const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;

function compareText(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function toPosix(path) {
  return path.split(sep).join("/");
}

function relativePath(rootDir, filePath) {
  return toPosix(relative(rootDir, filePath));
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function addError(errors, rootDir, filePath, message) {
  errors.push({ path: relativePath(rootDir, filePath), message });
}

export function scanBots(rootDir) {
  const botsDir = join(rootDir, "bots");
  let entries;

  try {
    entries = readdirSync(botsDir, { withFileTypes: true });
  } catch (error) {
    return {
      entries: [],
      errors: [{ path: "bots", message: `无法读取目录：${error.message}` }],
    };
  }

  const directories = entries
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => compareText(a.name, b.name));

  return {
    entries: directories.map((entry) => ({
      name: entry.name,
      dirPath: join(botsDir, entry.name),
    })),
    errors: [],
  };
}

function validateMetadata(metadata, entryName, rootDir, metadataPath, errors) {
  if (metadata.schemaVersion !== 1) {
    addError(errors, rootDir, metadataPath, "schemaVersion 必须为整数 1");
  }

  if (!isNonEmptyString(metadata.id)) {
    addError(errors, rootDir, metadataPath, "id 必须是非空字符串");
  } else {
    if (!KEBAB_CASE.test(metadata.id)) {
      addError(errors, rootDir, metadataPath, "id 必须使用小写 kebab-case");
    }
    if (metadata.id !== entryName) {
      addError(errors, rootDir, metadataPath, `id 必须与目录名一致（${entryName}）`);
    }
  }

  if (!isNonEmptyString(metadata.name)) {
    addError(errors, rootDir, metadataPath, "name 必须是非空字符串");
  }

  if (!isNonEmptyString(metadata.nameEn)) {
    addError(errors, rootDir, metadataPath, "nameEn 必须是非空字符串");
  }

  if (!isNonEmptyString(metadata.summary)) {
    addError(errors, rootDir, metadataPath, "summary 必须是非空字符串");
  } else if ([...metadata.summary].length > 80) {
    addError(errors, rootDir, metadataPath, "summary 不能超过 80 个字符");
  }

  if (!isNonEmptyString(metadata.summaryEn)) {
    addError(errors, rootDir, metadataPath, "summaryEn 必须是非空字符串");
  } else if ([...metadata.summaryEn].length > 80) {
    addError(errors, rootDir, metadataPath, "summaryEn 不能超过 80 个字符");
  }

  if (!CATEGORY_IDS.has(metadata.category)) {
    addError(
      errors,
      rootDir,
      metadataPath,
      `category 必须是：${[...CATEGORY_IDS].join("、")}`,
    );
  }

  if (!Array.isArray(metadata.tags) || metadata.tags.length === 0) {
    addError(errors, rootDir, metadataPath, "tags 必须是非空数组");
  } else {
    const seen = new Set();
    for (const tag of metadata.tags) {
      if (typeof tag !== "string" || !KEBAB_CASE.test(tag)) {
        addError(errors, rootDir, metadataPath, `非法 tag：${String(tag)}`);
      } else if (seen.has(tag)) {
        addError(errors, rootDir, metadataPath, `tags 不能重复：${tag}`);
      } else {
        seen.add(tag);
      }
    }
  }

  if (typeof metadata.language !== "string" || !BCP_47.test(metadata.language)) {
    addError(errors, rootDir, metadataPath, "language 必须符合 BCP 47 格式");
  }

  if (typeof metadata.version !== "string" || !SEMVER.test(metadata.version)) {
    addError(errors, rootDir, metadataPath, "version 必须符合 SemVer");
  }

  validateSoulContent(metadata.soul, "soul", REQUIRED_SOUL_HEADINGS, rootDir, metadataPath, errors);
  validateSoulContent(metadata.soulEn, "soulEn", REQUIRED_SOUL_EN_HEADINGS, rootDir, metadataPath, errors);
}

function validateSoulContent(soul, field, headings, rootDir, metadataPath, errors) {
  if (!isNonEmptyString(soul)) {
    addError(errors, rootDir, metadataPath, `${field} 必须是非空字符串`);
    return;
  }

  if (/^(?:\uFEFF)?---\r?\n/.test(soul)) {
    addError(errors, rootDir, metadataPath, `${field} 不能包含 frontmatter`);
  }

  for (const heading of headings) {
    const pattern = new RegExp(`^##[ \\t]+${heading}[ \\t]*\\r?$`, "m");
    if (!pattern.test(soul)) {
      addError(errors, rootDir, metadataPath, `${field} 缺少必需章节：## ${heading}`);
    }
  }
}

export function validateBot(dirPath, entryName, rootDir = process.cwd()) {
  const errors = [];
  let metadata = null;
  let entries;

  try {
    entries = readdirSync(dirPath, { withFileTypes: true });
  } catch (error) {
    addError(errors, rootDir, dirPath, `无法读取 Bot 目录：${error.message}`);
    return { metadata, errors };
  }

  const entryNames = new Set(entries.map((entry) => entry.name));
  const allowedFiles = new Set(["bot.json"]);

  for (const entry of entries) {
    if (!allowedFiles.has(entry.name)) {
      addError(
        errors,
        rootDir,
        join(dirPath, entry.name),
        "Bot 目录中不允许额外文件或目录",
      );
    }
  }

  const metadataPath = join(dirPath, "bot.json");
  if (!entryNames.has("bot.json")) {
    addError(errors, rootDir, metadataPath, "缺少 bot.json");
  } else {
    try {
      const parsed = JSON.parse(readFileSync(metadataPath, "utf8"));
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        addError(errors, rootDir, metadataPath, "bot.json 必须是 JSON 对象");
      } else {
        metadata = parsed;
        validateMetadata(metadata, entryName, rootDir, metadataPath, errors);
      }
    } catch (error) {
      addError(errors, rootDir, metadataPath, `JSON 解析失败：${error.message}`);
    }
  }

  return { metadata, errors };
}

export function validateRepository(rootDir) {
  const scan = scanBots(rootDir);
  const errors = [...scan.errors];
  const bots = [];
  const seenIds = new Map();

  for (const entry of scan.entries) {
    const result = validateBot(entry.dirPath, entry.name, rootDir);
    errors.push(...result.errors);

    if (result.metadata) {
      bots.push({
        dirName: entry.name,
        dirPath: entry.dirPath,
        metadata: result.metadata,
      });

      if (typeof result.metadata.id === "string") {
        if (seenIds.has(result.metadata.id)) {
          addError(
            errors,
            rootDir,
            join(entry.dirPath, "bot.json"),
            `重复的 Bot id：${result.metadata.id}`,
          );
        } else {
          seenIds.set(result.metadata.id, entry.name);
        }
      }
    }
  }

  errors.sort(
    (a, b) => compareText(a.path, b.path) || compareText(a.message, b.message),
  );

  return { bots, errors };
}

function main() {
  const rootDir = process.argv[2] ? resolve(process.argv[2]) : process.cwd();
  const result = validateRepository(rootDir);

  if (result.errors.length > 0) {
    for (const error of result.errors) {
      console.error(`${error.path}: ${error.message}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(`校验通过：${result.bots.length} 个 Bot。`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
