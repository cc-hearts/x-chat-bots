# X-Chat Bots SOUL 人设库设计

- 日期：2026-12-05
- 状态：设计已确认，待实施
- 目标仓库：`~/dev/own/x-chat-bots`
- 关联产品：X-Chat（`~/dev/oss/x-chat`）

## 1. 背景与定位

X-Chat 的 Bot 由两部分组成：`settings.json` 中的运行配置，以及 Bot 独立目录中的 `SOUL.md` 和 `MEMORY.md`。其中 `SOUL.md` 定义角色、职责、工作方式与边界，是决定 Bot 行为风格的核心内容。

本项目建立一个独立、轻量、原创的 SOUL 人设库，用于收集和维护常用 Bot 角色。项目不修改 X-Chat 主仓库，不实现导入 CLI，也不管理 Agent、模型、权限、定时任务或用户长期记忆。

首批交付 10 个高频 Bot，覆盖工程、写作、产品、内容、数据和日常事务场景。

## 2. 目标与非目标

### 2.1 目标

- 提供可直接复制到 X-Chat 的纯 Markdown `SOUL.md`。
- 用统一元数据支持分类、检索和目录生成。
- 用无第三方依赖的 Node.js 脚本保证内容结构一致。
- 通过自动化测试和 CI 阻止无效或过期目录进入主分支。
- 保留清晰的新增与维护流程，便于持续扩充 Bot。

### 2.2 非目标

- 不在 X-Chat 主仓库中增加内置物料库或导入界面。
- 不提供命令行导入、安装或覆盖 X-Chat 本地文件的能力。
- 不收集或分发个人 `MEMORY.md` 数据。
- 不保存 Agent、模型、权限、定时任务等运行配置。
- 不在首批引入第三方社区内容及其授权元数据。
- 不建设网站、数据库或服务端 API。

## 3. 仓库结构

```text
x-chat-bots/
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-12-05-x-chat-bots-design.md
├── bots/
│   ├── README.md
│   ├── code-reviewer/
│   │   ├── bot.json
│   │   └── SOUL.md
│   └── ...
├── catalog.json
├── scripts/
│   ├── validate.mjs
│   └── catalog.mjs
├── tests/
│   ├── validate.test.mjs
│   └── catalog.test.mjs
└── .github/
    └── workflows/
        └── validate.yml
```

`bots/README.md` 与 `catalog.json` 是生成产物，不允许手工维护。每个 Bot 目录只包含 `bot.json` 和 `SOUL.md` 两个文件。

## 4. Bot 元数据

每个 `bot.json` 使用以下结构：

```json
{
  "schemaVersion": 1,
  "id": "code-reviewer",
  "name": "代码审查官",
  "summary": "发现正确性、安全性与可维护性问题，并给出可执行修改建议。",
  "category": "engineering",
  "tags": ["code-review", "quality", "security"],
  "language": "zh-CN",
  "version": "1.0.0"
}
```

字段约束：

- `schemaVersion`：当前固定为整数 `1`。
- `id`：小写 kebab-case，必须与所在目录名完全一致，全库唯一。
- `name`：非空展示名；首批内容使用中文。
- `summary`：一句话说明角色侧重点，必须不超过 80 个字符。
- `category`：固定枚举 `engineering`、`writing`、`product`、`data`、`content`、`productivity`。
- `tags`：非空数组，元素为小写 kebab-case，单个 Bot 内不允许重复。
- `language`：BCP 47 语言代码，首批统一为 `zh-CN`。
- `version`：符合 SemVer 的版本号。

## 5. SOUL 内容规范

每个 `SOUL.md` 都是可直接复制到 X-Chat 的纯 Markdown，不使用 YAML frontmatter，不包含元数据或本地路径。统一模板为：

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

- 信息不足时先提出关键问题，不擅自补全重要事实。
- 不执行高风险或破坏性操作，先说明影响并等待确认。
- 不编造引用、数据、测试结果或已完成动作。

## 输出格式

- 结论：先给简短结论。
- 依据：列出关键依据或权衡。
- 下一步：给出可执行动作与验收方式。
```

内容质量要求：

- 每个 Bot 至少包含三项具体职责和三条可执行工作原则。
- 必须明确何时向用户追问，以及如何处理信息不足。
- 必须包含安全、真实性和高风险操作边界。
- 输出格式应适合该角色，不要求所有 Bot 使用完全相同的措辞。
- 不写入个人项目路径、账号、令牌、用户记忆或第三方原文。

自动校验只检查章节存在、结构合法和文件约束；职责数量、建议质量、隐私风险和表达效果由人工评审检查。

## 6. 首批 10 个 Bot

| 分类 | 目录 | 名称 | 核心侧重点 |
| --- | --- | --- | --- |
| engineering | `code-reviewer` | 代码审查官 | 正确性、安全性、可维护性 |
| engineering | `debugging-assistant` | 调试排障助手 | 复现、定位、验证修复 |
| engineering | `software-architect` | 软件架构师 | 方案权衡、系统边界、演进路径 |
| engineering | `refactoring-specialist` | 重构顾问 | 小步改造、行为保持、风险控制 |
| engineering | `test-engineer` | 测试工程师 | 测试策略、边界用例、回归验证 |
| writing | `technical-writer` | 技术写作助手 | 文档结构、准确性、可读性 |
| product | `product-planner` | 产品需求助手 | 需求澄清、范围控制、验收标准 |
| content | `copywriter` | 文案创作助手 | 表达清晰、语气一致、转化导向 |
| data | `data-analyst` | 数据分析助手 | 指标解释、因果边界、可视化建议 |
| productivity | `daily-assistant` | 日常事务助理 | 任务拆解、优先级、总结与提醒 |

分类展示名固定为：工程开发、技术写作、产品规划、数据分析、内容创作、日常事务。

## 7. 校验与生成脚本

### 7.1 `scripts/validate.mjs`

校验流程：

1. 扫描 `bots/` 下的一级目录。
2. 要求每个目录恰好包含 `bot.json` 和 `SOUL.md`。
3. 解析并校验 `bot.json` 的所有字段。
4. 检查目录名与 `id` 一致，且全库 `id` 唯一。
5. 检查 `SOUL.md` 非空、无 frontmatter、包含五个必需二级标题。
6. 汇总错误，按目录名稳定排序后输出。
7. 存在错误时退出码为 `1`，否则为 `0`；脚本不修改文件。

### 7.2 `scripts/catalog.mjs`

生成流程：

1. 复用校验逻辑，校验失败时立即停止。
2. 读取全部元数据，按分类枚举顺序和 Bot 名称排序。
3. 生成 `catalog.json`，结构固定为：
   ```json
   {
     "schemaVersion": 1,
     "generatedFrom": "bots",
     "categories": [
       {
         "id": "engineering",
         "name": "工程开发",
         "bots": [
           {
             "id": "code-reviewer",
             "name": "代码审查官",
             "summary": "发现正确性、安全性与可维护性问题，并给出可执行修改建议。",
             "path": "bots/code-reviewer",
             "tags": ["code-review", "quality", "security"],
             "language": "zh-CN",
             "version": "1.0.0"
           }
         ]
       }
     ]
   }
   ```
4. 生成 `bots/README.md`，包含分类标题，以及列为“Bot、简介、标签、版本”的表格。
5. 使用临时文件加重命名进行原子替换。
6. `--check` 模式只比较期望内容与现有文件，不写入；不一致时退出码为 `1`。

生成内容不包含当前时间、随机值或绝对路径，确保重复运行结果一致。

## 8. 测试策略

测试使用 Node.js 内置 `node:test`，在系统临时目录中构造仓库夹具，不依赖真实 Bot 内容。

覆盖场景：

- 合法 Bot 通过校验。
- JSON 解析失败、缺少字段、字段类型错误和非法枚举被拒绝。
- 目录名与 `id` 不一致、重复 `id` 被拒绝。
- 缺失 `SOUL.md`、空文件、frontmatter 和缺少必需标题被拒绝。
- 出现额外文件时给出明确错误。
- 校验错误包含路径和可操作信息，并按目录稳定排序。
- 目录生成结果按分类与名称稳定排序。
- 相同输入重复生成得到完全相同内容。
- `--check` 在一致时通过、不一致时失败且不写文件。
- 校验失败时目录生成不产生部分写入。

## 9. CI

GitHub Actions 在工作流中执行：

```bash
node --test
node scripts/validate.mjs
node scripts/catalog.mjs --check
```

触发条件为所有 pull request 和推送到 `main` 分支。CI 不安装第三方依赖，也不发布任何产物。

## 10. 错误处理

- 校验脚本输出 `文件路径: 错误原因`，便于贡献者直接定位。
- 所有校验错误尽量一次报告，不因第一个错误立即终止。
- 目录生成在校验失败时不修改 `catalog.json` 或 `bots/README.md`。
- 原子写入失败时保留原文件，不留下半写入状态。
- CI 的 `--check` 失败表示生成产物过期，贡献者需运行 `node scripts/catalog.mjs` 后重新提交。

## 11. 贡献与版本流程

新增 Bot：

1. 创建 `bots/<slug>/`。
2. 添加 `bot.json` 和 `SOUL.md`。
3. 运行测试、校验和目录生成。
4. 确认 `catalog.json` 与 `bots/README.md` 已更新。
5. 提交 PR，并确认内容为原创或通用实践改写、不含个人信息和运行配置。

修改 Bot：

- 只修改角色行为或职责时，调整 `SOUL.md`。
- 修改名称、简介、分类或标签时，调整 `bot.json`。
- 内容发生变化时同步递增 `version`：措辞修正使用 patch，职责扩展使用 minor，行为定位不兼容调整使用 major。
- 生成目录并运行完整检查后再提交。

## 12. X-Chat 手动使用流程

1. 在 `bots/README.md` 中按分类查找角色。
2. 打开对应目录的 `SOUL.md`，复制全部正文。
3. 在 X-Chat 的 Bot 编辑器中粘贴到“角色与职责 (SOUL.md)”。
4. 根据需要单独设置 Agent、模型、权限和定时任务。
5. `MEMORY.md` 由用户在本地维护，不从仓库复制个人数据。

## 13. 验收标准

- 仓库包含完整的 README、贡献指南、许可证和设计文档。
- 首批 10 个 Bot 均通过元数据与 SOUL 结构校验。
- `catalog.json` 与 `bots/README.md` 可由脚本稳定重新生成。
- `node --test`、`node scripts/validate.mjs` 和 `node scripts/catalog.mjs --check` 全部通过。
- CI 工作流存在并覆盖 PR 与主分支推送。
- 文档明确说明手动复制方式、非目标和隐私边界。

## 14. 风险与权衡

| 风险 | 影响 | 缓解方式 |
| --- | --- | --- |
| 人设质量主观 | 不同使用者预期不一致 | 统一结构、明确职责与输出格式，通过样例逐步校准 |
| 提示词过度具体 | 限制 Agent 能力或导致机械输出 | 只定义角色边界和工作方式，不硬编码工具与步骤 |
| 目录产物过期 | 仓库展示与元数据不一致 | CI 强制 `--check`，生成脚本确定性输出 |
| 误写入个人数据 | 隐私泄露 | 贡献指南禁止个人信息，SOUL 不包含本地路径与记忆 |
| 范围膨胀 | 内容库变成工具平台 | 首批严格限制为纯 SOUL，CLI 和运行配置列为后续独立项目 |

## 15. 后续扩展

以下内容不属于首批范围，需另行设计：

- X-Chat SOUL 导入 CLI。
- 完整 Bot 配置模板，包括 Agent、模型、权限和定时任务。
- 第三方社区内容收录及授权元数据。
- Web 目录、搜索服务和投票评价体系。
