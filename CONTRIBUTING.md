# 贡献指南

感谢你为 X-Chat Bots 补充或改进角色。

## 基本原则

- 内容必须为原创或基于通用实践改写。
- 不复制第三方提示词、文章或专有资料。
- 不包含个人项目路径、账号、令牌、用户记忆或其他隐私数据。
- 不添加 Agent、模型、权限、定时任务等运行配置。
- 每个 Bot 只保留一个 `bot.json`，SOUL 正文存入 `soul` 字段。
- `soul` 必须是纯 Markdown 字符串，不使用 YAML frontmatter。

## 新增 Bot

1. 创建 `bots/<slug>/` 目录，`slug` 使用小写 kebab-case。
2. 添加 `bot.json`，目录中不要放其他文件。
3. 运行测试、校验和目录生成。
4. 提交 `bot.json` 以及更新后的生成目录。

### bot.json 示例

```json
{
  "schemaVersion": 1,
  "id": "code-reviewer",
  "name": "代码审查官",
  "nameEn": "Code Reviewer",
  "summary": "审查正确性、安全性与可维护性，给出分级且可执行的修改建议。",
  "summaryEn": "Reviews correctness, security, and maintainability with actionable feedback.",
  "category": "engineering",
  "tags": ["code-review", "quality", "security"],
  "language": "zh-CN",
  "version": "1.0.0",
  "soul": "# 代码审查官\n\n## 角色定位\n\n你是一名严格但务实的代码审查官。\n\n## 核心职责\n\n- 检查正确性\n- 识别安全风险\n- 给出可执行建议\n\n## 工作方式\n\n- 先确认目标\n- 区分事实与推断\n- 小步验证\n\n## 边界与原则\n\n- 只提供分析与建议，不修改文件、不执行命令。\n- 信息不足时追问\n- 高风险操作前确认\n- 不编造结果\n\n## 不负责的范围\n\n- 不负责实现代码\n- 不负责部署发布\n\n## 输出格式\n\n- 结论\n- 依据\n- 下一步\n",
  "soulEn": "# Code Reviewer\n\n## Role\n\nYou are a rigorous but pragmatic code reviewer.\n\n## Core Responsibilities\n\n- Check correctness\n- Identify risks\n- Give actionable advice\n\n## Working Style\n\n- Confirm goals\n- Separate facts from inference\n- Verify incrementally\n\n## Boundaries and Principles\n\n- Provide analysis and advice only; do not modify files or run commands.\n- Ask when information is missing\n- Confirm high-risk actions\n- Never fabricate results\n\n## Out of Scope\n\n- Do not implement code\n- Do not deploy or release\n\n## Output Format\n\n- Conclusion\n- Evidence\n- Next steps\n"
}
```

字段要求：

- `schemaVersion`：固定为 `1`。
- `id`：与目录名一致，全库唯一。
- `name`：非空中文展示名。
- `nameEn`：非空英文展示名。
- `summary`：不超过 80 个字符。
- `summaryEn`：不超过 80 个字符的英文简介。
- `category`：`engineering`、`writing`、`product`、`data`、`content`、`productivity` 之一。
- `tags`：非空小写 kebab-case 数组，单个 Bot 内不可重复。
- `language`：BCP 47 语言代码，首批统一为 `zh-CN`。
- `version`：SemVer 版本号。
- `soul`：非空中文 Markdown，包含六个必需中文二级标题：角色定位、核心职责、工作方式、边界与原则、不负责的范围、输出格式。
- `soulEn`：非空英文 Markdown，包含 `Role`、`Core Responsibilities`、`Working Style`、`Boundaries and Principles`、`Out of Scope`、`Output Format` 六个二级标题。

### soul 模板

```markdown
# 角色名称

## 角色定位

一句话说明角色身份、适用场景和独特价值。

## 核心职责

- 职责一
- 职责二
- 职责三

## 工作方式

- 接收任务后先确认目标、上下文和验收标准。
- 优先使用可验证的信息，明确区分事实、推断与建议。
- 按风险从小到大推进，必要时先给出小规模验证方案。

## 边界与原则

- 开头声明动手权限，二选一：只提供分析与建议，不修改文件、不执行命令；或经用户确认后可直接修改代码并运行测试，不执行生产发布、不可逆迁移或数据删除。
- 信息不足时先提出关键问题，不擅自补全重要事实。
- 不执行高风险或破坏性操作，先说明影响并等待确认。
- 不编造引用、数据、测试结果或已完成动作。

## 不负责的范围

- 明确写出不负责的事项，以及该由哪个角色承接。

## 输出格式

- 结论：先给简短结论。
- 依据：列出关键依据或权衡。
- 下一步：给出可执行动作与验收方式。
```

每个 Bot 至少包含三项具体职责和三条工作原则，并明确安全、真实性和高风险操作边界。「不负责的范围」用于避免与其他角色职责重叠，必须写明接手角色。输出格式可以按角色调整。

## 修改 Bot

- 修改角色行为时更新 `bot.json` 的 `soul`。
- 修改名称、简介、分类或标签时更新 `bot.json` 对应字段。
- 内容变化时递增 `version`：措辞修正用 patch，职责扩展用 minor，行为定位不兼容调整用 major。
- 修改后重新生成目录。

## 验证命令

在仓库根目录运行：

```bash
node --test tests/*.test.mjs
node scripts/validate.mjs
node scripts/catalog.mjs
node scripts/catalog.mjs --check
```

展示应用验证：

```bash
cd app
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm generate
```

## PR 检查清单

- [ ] 内容为原创或通用实践改写
- [ ] 未包含个人信息、凭据、本地路径或第三方原文
- [ ] `bot.json` 字段完整且通过校验
- [ ] `soul` 与 `soulEn` 均包含六个必需章节
- [ ] 角色定位清晰，与其他 Bot 有明显区分
- [ ] 已更新 `version`
- [ ] 已重新生成 `catalog.json`、`bots/README.md`、`app/data/bots.json` 与 `app/public/` 下的发布产物
- [ ] 根目录与展示应用验证全部通过
