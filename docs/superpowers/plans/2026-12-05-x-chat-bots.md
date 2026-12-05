# X-Chat Bots SOUL 人设库实施计划

- 日期：2026-12-05
- 状态：待用户评审
- 设计文档：`docs/superpowers/specs/2026-12-05-x-chat-bots-design.md`
- 目标目录：`~/dev/own/x-chat-bots`

## 1. 实施目标

按已确认设计建立独立的 SOUL 人设库，交付：

- 10 个原创高频 Bot 的 `bot.json` 与 `SOUL.md`。
- 元数据与 SOUL 结构校验脚本。
- 确定性目录生成脚本及 `--check` 模式。
- Node 内置测试与 GitHub Actions CI。
- README、贡献指南、许可证和生成目录。

本计划不包含 X-Chat 主仓库修改、导入 CLI、运行配置、第三方内容或网站。

## 2. 前置条件与约束

- 使用 Node.js 22 或更新版本。
- 不安装第三方依赖，不生成 `package.json`。
- 不执行 `git init`、提交或推送，除非用户另行明确要求。
- 保留目标目录中已有的设计文档，不覆盖无关文件。
- 所有脚本输出确定，不依赖时间、随机数或绝对路径。
- 先写测试再实现对应功能，最后运行完整验证。

## 3. 文件清单

```text
README.md
CONTRIBUTING.md
LICENSE
.gitignore
bots/README.md
bots/<10 个 slug>/bot.json
bots/<10 个 slug>/SOUL.md
catalog.json
scripts/validate.mjs
scripts/catalog.mjs
tests/validate.test.mjs
tests/catalog.test.mjs
.github/workflows/validate.yml
docs/superpowers/specs/2026-12-05-x-chat-bots-design.md
docs/superpowers/plans/2026-12-05-x-chat-bots.md
```

## 4. 公共实现约定

### 4.1 分类顺序

固定为：

1. `engineering`：工程开发
2. `writing`：技术写作
3. `product`：产品规划
4. `data`：数据分析
5. `content`：内容创作
6. `productivity`：日常事务

### 4.2 校验错误格式

统一输出为：

```text
<相对路径>: <错误原因>
```

错误按目录名稳定排序；CLI 退出码为 `0` 或 `1`。

### 4.3 模块边界

- `validate.mjs` 导出可复用的扫描与校验函数。
- 只有直接执行 `validate.mjs` 时才运行 CLI 输出与退出码处理。
- `catalog.mjs` 导入校验函数，不通过子进程调用校验脚本。
- 文件写入统一使用临时文件 + `rename`，失败时清理临时文件。

## 5. 阶段 0：仓库骨架与基础文档

步骤：

1. 确认目标目录现有内容，仅保留已生成的设计与计划文档。
2. 创建 `bots/`、`scripts/`、`tests/` 和 `.github/workflows/`。
3. 编写 `README.md`，说明项目定位、非目标、目录导航和手动复制方法。
4. 编写 `CONTRIBUTING.md`，说明元数据字段、SOUL 章节、原创与隐私要求、验证命令。
5. 添加 MIT `LICENSE`。
6. 创建 `.gitignore`，忽略 `.DS_Store` 和临时文件。

完成标准：

- 文档路径与设计一致。
- README 不包含尚未实现的 CLI 或导入功能。
- 贡献指南中的命令与后续脚本一致。

## 6. 阶段 1：元数据与 SOUL 校验

### 6.1 先写测试

创建 `tests/validate.test.mjs`，使用临时目录夹具覆盖：

- 合法 Bot 通过。
- JSON 解析错误、缺少字段、类型错误、非法分类、非法 SemVer。
- `id` 与目录不一致、重复 `id`、非法标签或重复标签。
- 缺少 `SOUL.md`、空 SOUL、frontmatter、缺少必需标题。
- Bot 目录包含额外文件。
- 多条错误稳定排序并全部返回。

### 6.2 实现校验模块

创建 `scripts/validate.mjs`：

1. 定义分类枚举、分类展示名、必需字段和 SOUL 标题。
2. 实现 `scanBots(rootDir)`，读取 `bots/` 一级目录。
3. 实现 `validateBot(dirPath, entryName)`，返回元数据与错误列表。
4. 实现 `validateRepository(rootDir)`，汇总并排序错误。
5. 增加直接执行入口，输出错误或成功摘要，设置退出码。

### 6.3 验证

```bash
node --test tests/validate.test.mjs
node scripts/validate.mjs
```

完成标准：

- 所有校验测试通过。
- 合法仓库退出码为 `0`。
- 非法仓库退出码为 `1`，错误包含相对路径且不修改文件。

## 7. 阶段 2：目录生成与检查模式

### 7.1 先写测试

创建 `tests/catalog.test.mjs`，覆盖：

- 分类与 Bot 排序正确。
- `catalog.json` 结构符合设计。
- `bots/README.md` 包含全部分类与表格列。
- 相同输入重复生成结果一致。
- `--check` 一致时通过，不一致时失败且不写文件。
- 校验失败时不修改现有生成产物。

### 7.2 实现生成脚本

创建 `scripts/catalog.mjs`：

1. 导入 `validateRepository`，校验失败时停止。
2. 构造 `catalog.json` 对象。
3. 构造 `bots/README.md` 内容。
4. 实现 `writeAtomic(filePath, content)`。
5. 实现 `--check` 分支，只比较内容。
6. 增加直接执行入口与清晰退出码。

### 7.3 验证

```bash
node --test tests/catalog.test.mjs
node scripts/catalog.mjs
node scripts/catalog.mjs --check
```

完成标准：

- 生成文件可重复生成且无差异。
- `--check` 不写入文件。
- 校验失败时生成产物保持原样。

## 8. 阶段 3：编写首批 10 个 Bot

按以下顺序创建目录，每组完成后运行一次校验：

1. 工程开发：`code-reviewer`、`debugging-assistant`、`software-architect`、`refactoring-specialist`、`test-engineer`。
2. 技术写作：`technical-writer`。
3. 产品规划：`product-planner`。
4. 数据分析：`data-analyst`。
5. 内容创作：`copywriter`。
6. 日常事务：`daily-assistant`。

每个目录包含：

- `bot.json`：填写设计规定的全部字段，版本从 `1.0.0` 开始。
- `SOUL.md`：按统一模板撰写，包含五个必需二级标题。

每个 Bot 的人工检查项：

- 职责具体且与其他角色有区分。
- 明确信息不足时的追问方式。
- 明确安全、真实性和高风险操作边界。
- 输出格式符合角色场景。
- 不含个人路径、账号、令牌、用户记忆或第三方原文。
- 不含 Agent、模型、权限或定时任务配置。

完成标准：

- 10 个目录均通过 `node scripts/validate.mjs`。
- 每个 SOUL 至少有三项职责和三条工作原则。
- 角色之间无明显重复或定位冲突。

## 9. 阶段 4：生成目录并完善文档

步骤：

1. 运行 `node scripts/catalog.mjs` 生成 `catalog.json` 与 `bots/README.md`。
2. 检查分类顺序、名称、简介、标签和版本。
3. 确认根 README 的目录导航与生成目录一致。
4. 确认贡献指南覆盖新增、修改、版本递增和隐私要求。
5. 运行 `node scripts/catalog.mjs --check`。

完成标准：

- 生成目录包含全部 10 个 Bot。
- 重新生成无差异。
- README 明确说明仅支持手动复制 SOUL。

## 10. 阶段 5：GitHub Actions CI

创建 `.github/workflows/validate.yml`：

1. 在 pull request 和推送 `main` 时触发。
2. 使用 `actions/checkout` 与 `actions/setup-node`，Node 版本设为 `22`。
3. 不执行依赖安装。
4. 依次运行：
   ```bash
   node --test
   node scripts/validate.mjs
   node scripts/catalog.mjs --check
   ```

完成标准：

- 工作流 YAML 语法有效。
- 命令与本地验证一致。
- 不包含发布、部署或凭据步骤。

## 11. 阶段 6：完整验证与交付检查

在目标目录运行：

```bash
node --test
node scripts/validate.mjs
node scripts/catalog.mjs --check
```

额外检查：

- 所有 Bot 目录只包含 `bot.json` 与 `SOUL.md`。
- 生成产物与脚本输出一致。
- README、贡献指南和设计文档描述一致。
- 未修改 `~/dev/oss/x-chat`。
- 未执行 `git init`、提交或推送。

完成标准：

- 三条命令全部退出码为 `0`。
- 10 个 Bot 的人工质量检查完成。
- 向用户报告变更文件、验证结果和任何未执行项。

## 12. 实施顺序与停止点

推荐顺序：

```text
仓库骨架
  → 校验测试与实现
  → 目录生成测试与实现
  → 10 个 Bot 内容
  → 生成目录与文档
  → CI
  → 完整验证
  → 向用户汇报
```

本计划完成后不自动开始实现，也不自动进行 Git 操作；需用户明确批准实施。
