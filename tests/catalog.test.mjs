import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { buildCatalog, checkCatalog, writeAtomic } from "../scripts/catalog.mjs";

const validSoul = `# 测试角色

## 角色定位

用于验证目录生成。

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

## 输出格式

- 结论
- 依据
- 下一步
`;

const validSoulEn = `# Test Role

## Role

Validates catalog generation.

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

## Output Format

- Conclusion
- Evidence
- Next steps
`;

function setupRepo(t) {
  const root = mkdtempSync(join(tmpdir(), "x-chat-bots-catalog-"));
  mkdirSync(join(root, "bots"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

function writeBot(root, slug, overrides = {}, soul = validSoul) {
  const dir = join(root, "bots", slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "bot.json"),
    JSON.stringify(
      {
        schemaVersion: 1,
        id: slug,
        name: slug,
        nameEn: `${slug} EN`,
        summary: `${slug} 的简介。`,
        summaryEn: `${slug} summary.`,
        category: "engineering",
        tags: ["testing"],
        language: "zh-CN",
        version: "1.0.0",
        soul,
        soulEn: validSoulEn,
        ...overrides,
      },
      null,
      2,
    ),
  );
}

function writeGenerated(root, generated) {
  writeAtomic(join(root, "catalog.json"), `${JSON.stringify(generated.catalog, null, 2)}\n`);
  writeAtomic(join(root, "bots", "README.md"), generated.markdown);
  writeAtomic(
    join(root, "app", "data", "bots.json"),
    `${JSON.stringify(generated.appData, null, 2)}\n`,
  );
}

test("builds a catalog in fixed category and name order", (t) => {
  const root = setupRepo(t);
  writeBot(root, "aaa-writer", { name: "Writer", category: "writing" });
  writeBot(root, "zzz-beta", { name: "Beta" });
  writeBot(root, "mmm-alpha", { name: "Alpha" });

  const generated = buildCatalog(root);

  assert.equal(generated.catalog.schemaVersion, 1);
  assert.equal(generated.catalog.generatedFrom, "bots");
  assert.deepEqual(
    generated.catalog.categories.map((category) => category.id),
    ["engineering", "writing"],
  );
  assert.deepEqual(
    generated.catalog.categories[0].bots.map((bot) => bot.name),
    ["Alpha", "Beta"],
  );
  assert.equal(generated.catalog.categories[0].bots[0].path, "bots/mmm-alpha");
  assert.equal(generated.appData.categories[0].bots[0].category, "engineering");
  assert.equal(generated.appData.categories[0].bots[0].categoryNameEn, "Engineering");
  assert.equal(generated.appData.categories[0].bots[0].soul, validSoul);
  assert.equal(generated.appData.categories[0].bots[0].soulEn, validSoulEn);
});

test("renders Markdown categories, links, and table columns", (t) => {
  const root = setupRepo(t);
  writeBot(root, "reviewer", { name: "审查员", tags: ["review", "quality"] });

  const generated = buildCatalog(root);

  assert.match(generated.markdown, /^# Bot 目录/m);
  assert.match(generated.markdown, /^## 工程开发/m);
  assert.match(generated.markdown, /\| Bot \| 简介 \| 标签 \| 版本 \|/);
  assert.match(generated.markdown, /\[审查员\]\(\.\/reviewer\/bot\.json\)/);
  assert.match(generated.markdown, /review, quality/);
});

test("produces deterministic output for identical input", (t) => {
  const root = setupRepo(t);
  writeBot(root, "one");
  writeBot(root, "two", { category: "product" });

  assert.deepEqual(buildCatalog(root), buildCatalog(root));
});

test("check mode reports stale files without modifying them", (t) => {
  const root = setupRepo(t);
  writeBot(root, "one");
  const generated = buildCatalog(root);
  writeGenerated(root, generated);

  assert.deepEqual(checkCatalog(root), []);

  const catalogPath = join(root, "catalog.json");
  writeFileSync(catalogPath, "stale\n");
  const stale = checkCatalog(root);

  assert.deepEqual(stale.map((item) => item.path), ["catalog.json"]);
  assert.equal(readFileSync(catalogPath, "utf8"), "stale\n");

  writeGenerated(root, generated);
  const appDataPath = join(root, "app", "data", "bots.json");
  writeFileSync(appDataPath, "stale app data\n");
  const staleAppData = checkCatalog(root);
  assert.deepEqual(staleAppData.map((item) => item.path), ["app/data/bots.json"]);
  assert.equal(readFileSync(appDataPath, "utf8"), "stale app data\n");
});

test("does not write generated files when validation fails", (t) => {
  const root = setupRepo(t);
  writeBot(root, "broken", {}, validSoul.replace("## 输出格式", "## 其他"));
  const catalogPath = join(root, "catalog.json");
  const readmePath = join(root, "bots", "README.md");
  const appDataPath = join(root, "app", "data", "bots.json");
  writeFileSync(catalogPath, "original catalog\n");
  writeFileSync(readmePath, "original readme\n");
  mkdirSync(join(root, "app", "data"), { recursive: true });
  writeFileSync(appDataPath, "original app data\n");

  assert.throws(() => buildCatalog(root), /校验失败/);
  assert.equal(readFileSync(catalogPath, "utf8"), "original catalog\n");
  assert.equal(readFileSync(readmePath, "utf8"), "original readme\n");
  assert.equal(readFileSync(appDataPath, "utf8"), "original app data\n");
});
