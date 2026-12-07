[English](README.en.md) | 简体中文

# X-Chat Bots

一个独立、轻量、原创的 X-Chat Bot SOUL 人设库，并附带 Vue + Nuxt 展示应用。

每个 Bot 只保留一个 `bot.json`，元数据、中文 SOUL 和英文 SOUL 都保存在 JSON 中。仓库不管理 Agent、模型、权限、定时任务或个人长期记忆。

## 功能

- 12 个原创高频 Bot，覆盖工程、写作、产品、数据、内容和日常事务。
- Nuxt 静态展示站：目录、搜索、分类与标签筛选、独立详情页、复制 SOUL、深浅色主题。
- 页面 UI 与 Bot 定义支持中英文一键切换。
- Node 校验与确定性目录生成。
- 本地运行与静态部署。

## 在线目录

完整 Bot 列表见 [bots/README.md](bots/README.md)，展示应用位于 [app/](app/)。点击卡片进入 `/bots/<id>` 详情页，可查看并复制完整 SOUL 定义。

- 线上站点：https://cc-hearts.github.io/x-chat-bots/
- GitHub 仓库：https://github.com/cc-hearts/x-chat-bots

首批包含 12 个高频角色：

- 工程开发：代码审查、调试排障、软件架构、重构、测试、依赖升级、全栈交付
- 技术写作：技术文档
- 产品规划：需求澄清与验收
- 数据分析：指标与推断
- 内容创作：文案表达
- 日常事务：任务拆解与总结

## 在 X-Chat 中使用

1. 在 [bots/README.md](bots/README.md) 中找到需要的角色。
2. 打开对应目录的 `bot.json`，复制 `soul` 字段正文。
3. 在 X-Chat 的 Bot 编辑器中粘贴到“角色与职责 (SOUL.md)”。
4. 按需单独设置 Agent、模型、权限或定时任务。
5. `MEMORY.md` 由用户在本地维护，不从仓库复制个人数据。

本项目不提供导入 CLI。

## 运行展示应用

需要 Node.js 22 或更新版本，以及 pnpm。

```bash
cd app
pnpm install
pnpm dev
```

静态生成：

```bash
cd app
pnpm generate
```

产物位于 `app/.output/public`，可部署到任意静态托管。

## 内容工具链

在仓库根目录运行：

```bash
node --test tests/*.test.mjs
node scripts/validate.mjs
node scripts/catalog.mjs
node scripts/catalog.mjs --check
```

- `validate.mjs` 校验单 JSON 元数据与 `soul` 结构。
- `catalog.mjs` 生成 `catalog.json`、`bots/README.md` 和 `app/data/bots.json`。
- `--check` 只检查生成产物是否过期，不写入文件。

## 仓库结构

```text
bots/<slug>/bot.json    Bot 元数据与 SOUL 正文
app/                    Nuxt 展示应用
app/data/bots.json      自动生成的前端数据
scripts/                校验与目录生成
tests/                  根目录 Node 测试
catalog.json            自动生成的机器可读目录
```

## 贡献

新增或修改 Bot 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

所有内容必须为原创或基于通用实践改写，不得包含个人信息、凭据、本地路径或第三方原文。

## 许可证

[MIT](LICENSE)
