import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import {
  CATEGORIES,
  REQUIRED_SOUL_EN_HEADINGS,
  REQUIRED_SOUL_HEADINGS,
  validateRepository,
} from "../scripts/validate.mjs";

const validSoul = `# 测试角色

## 角色定位

用于验证仓库结构。

## 核心职责

- 检查输入
- 给出结论
- 说明下一步

## 工作方式

- 先确认目标
- 区分事实与推断
- 小步验证

## 边界与原则

- 信息不足时追问
- 高风险操作前确认
- 不编造结果

## 不负责的范围

- 不负责实现代码
- 不负责部署发布

## 输出格式

- 结论
- 依据
- 下一步
`;

const validSoulEn = `# Test Role

## Role

Validates the repository schema.

## Core Responsibilities

- Check input
- Provide a conclusion
- Explain next steps

## Working Style

- Confirm the goal
- Separate facts from inference
- Verify incrementally

## Boundaries and Principles

- Ask when information is missing
- Confirm high-risk actions
- Never fabricate results

## Out of Scope

- Do not implement code
- Do not deploy or release

## Output Format

- Conclusion
- Evidence
- Next steps
`;

function setupRepo(t) {
  const root = mkdtempSync(join(tmpdir(), "x-chat-bots-test-"));
  mkdirSync(join(root, "bots"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

function metadataFor(slug, overrides = {}) {
  return {
    schemaVersion: 1,
    id: slug,
    name: "测试角色",
    nameEn: "Test Role",
    summary: "用于验证仓库结构与校验规则。",
    summaryEn: "Validates the repository schema and generation rules.",
    category: "engineering",
    tags: ["testing", "quality"],
    language: "zh-CN",
    version: "1.0.0",
    soul: validSoul,
    soulEn: validSoulEn,
    ...overrides,
  };
}

function writeBot(root, slug, metadata = {}) {
  const dir = join(root, "bots", slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "bot.json"), JSON.stringify(metadataFor(slug, metadata), null, 2));
  return dir;
}

function hasError(result, fragment) {
  return result.errors.some(
    (error) => error.message.includes(fragment) || error.path.includes(fragment),
  );
}

test("accepts a valid bot and exposes the schema contract", (t) => {
  const root = setupRepo(t);
  writeBot(root, "code-reviewer");

  const result = validateRepository(root);

  assert.deepEqual(result.errors, []);
  assert.equal(result.bots.length, 1);
  assert.equal(result.bots[0].metadata.id, "code-reviewer");
  assert.equal(result.bots[0].metadata.soul, validSoul);
  assert.equal(result.bots[0].metadata.soulEn, validSoulEn);
  assert.deepEqual(
    CATEGORIES.map((category) => category.id),
    ["engineering", "writing", "product", "data", "content", "productivity"],
  );
  assert.deepEqual(REQUIRED_SOUL_HEADINGS, [
    "角色定位",
    "核心职责",
    "工作方式",
    "边界与原则",
    "不负责的范围",
    "输出格式",
  ]);
  assert.deepEqual(REQUIRED_SOUL_EN_HEADINGS, [
    "Role",
    "Core Responsibilities",
    "Working Style",
    "Boundaries and Principles",
    "Out of Scope",
    "Output Format",
  ]);
});

test("reports invalid JSON with the metadata path", (t) => {
  const root = setupRepo(t);
  const dir = writeBot(root, "broken");
  writeFileSync(join(dir, "bot.json"), "{");

  const result = validateRepository(root);

  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0].path, /broken\/bot\.json$/);
  assert.match(result.errors[0].message, /JSON/);
});

test("validates metadata fields, formats, and tag uniqueness", (t) => {
  const root = setupRepo(t);
  writeBot(root, "invalid", {
    schemaVersion: 2,
    name: "",
    nameEn: "",
    summary: "长".repeat(81),
    summaryEn: "长".repeat(81),
    category: "unknown",
    tags: ["valid", "valid"],
    language: "not a language",
    version: "1.0",
    soulEn: validSoulEn.replace("## Output Format", "## Other"),
  });

  const result = validateRepository(root);

  for (const fragment of [
    "schemaVersion",
    "name",
    "nameEn",
    "summary",
    "summaryEn",
    "soulEn",
    "category",
    "tags",
    "language",
    "version",
  ]) {
    assert.ok(hasError(result, fragment), `missing error for ${fragment}`);
  }
});

test("rejects directory id mismatches and duplicate ids", (t) => {
  const root = setupRepo(t);
  writeBot(root, "alpha", { id: "beta" });
  writeBot(root, "beta", { id: "beta" });

  const result = validateRepository(root);

  assert.ok(hasError(result, "目录名"));
  assert.ok(hasError(result, "重复"));
});

test("rejects empty, frontmatter, and incomplete soul content", (t) => {
  const cases = [
    { name: "empty", soul: "", fragment: "soul" },
    { name: "frontmatter", soul: `---\nname: test\n---\n${validSoul}`, fragment: "frontmatter" },
    { name: "missing-heading", soul: validSoul.replace("## 输出格式", "## 其他"), fragment: "输出格式" },
    {
      name: "missing-out-of-scope",
      soul: validSoul.replace("## 不负责的范围", "## 其他"),
      fragment: "不负责的范围",
    },
  ];

  for (const item of cases) {
    const root = setupRepo(t);
    writeBot(root, item.name, { soul: item.soul });
    const result = validateRepository(root);
    assert.ok(hasError(result, item.fragment), `missing error for ${item.name}`);
  }
});

test("rejects missing soul and extra files", (t) => {
  const root = setupRepo(t);
  writeBot(root, "missing-soul", { soul: undefined });
  const extra = writeBot(root, "extra-file");
  writeFileSync(join(extra, "SOUL.md"), "legacy file");
  writeFileSync(join(extra, "notes.md"), "extra");

  const result = validateRepository(root);

  assert.ok(hasError(result, "soul"));
  assert.ok(hasError(result, "额外文件"));
});

test("sorts all errors by relative path", (t) => {
  const root = setupRepo(t);
  const zDir = writeBot(root, "z-bot");
  const aDir = writeBot(root, "a-bot");
  writeFileSync(join(zDir, "bot.json"), "{");
  writeFileSync(join(aDir, "bot.json"), "{");

  const result = validateRepository(root);
  const paths = result.errors.map((error) => error.path);

  assert.deepEqual(paths, [...paths].sort());
});
