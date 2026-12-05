# X-Chat Bots 展示应用设计

- 日期：2026-12-05
- 状态：已获用户批准，直接实施
- 目标目录：`~/dev/own/x-chat-bots`
- 前序设计：`2026-12-05-x-chat-bots-design.md`

## 1. 背景

现有仓库已交付 10 个 Bot 的 `bot.json` 与 `SOUL.md`，并提供校验、目录生成和 CI。用户希望增加一个可本地运行、可静态部署的 Vue + Nuxt 展示应用，同时将 Bot 数据迁移为单一 JSON 数据源。

本设计覆盖数据格式迁移、Nuxt 子应用、展示交互、测试和部署，不包含管理后台、数据库、登录、在线试玩或 Git 写操作。

## 2. 目标与非目标

### 2.1 目标

- 每个 Bot 只保留一个 `bot.json`，元数据与 SOUL 正文均保存在 JSON 中。
- 在 `app/` 中建立 Nuxt 4 + Vue 3 + TypeScript 静态应用。
- 提供 Bot 目录、关键词搜索、分类与标签筛选、独立详情页、复制 SOUL 和深浅色主题。
- 根目录脚本继续负责校验与生成，前端只消费生成后的 JSON。
- 支持本地预览和任意静态托管部署。

### 2.2 非目标

- 不提供内容管理后台或文件写回。
- 不引入数据库、用户系统、收藏、评论、投稿或在线模型调用。
- 不修改 X-Chat 主仓库。
- 不保留 `SOUL.md` 作为长期数据源。
- 不建设服务端 API。

## 3. 仓库结构

```text
x-chat-bots/
├── bots/<slug>/bot.json
├── scripts/
│   ├── validate.mjs
│   └── catalog.mjs
├── tests/
├── catalog.json
├── app/
│   ├── data/bots.json
│   ├── app.vue
│   ├── assets/css/main.css
│   ├── components/
│   ├── composables/
│   ├── pages/
│   │   ├── index.vue
│   │   └── bots/[id].vue
│   ├── nuxt.config.ts
│   ├── package.json
│   └── tsconfig.json
├── .github/workflows/validate.yml
└── docs/superpowers/
```

根目录继续维护内容与工具，`app/` 是独立 Nuxt 包。`catalog.json` 与 `app/data/bots.json` 都是生成产物。

## 4. 数据模型

每个 `bots/<slug>/bot.json` 包含：

```json
{
  "schemaVersion": 1,
  "id": "code-reviewer",
  "name": "代码审查官",
  "summary": "审查正确性、安全性与可维护性，给出分级且可执行的修改建议。",
  "category": "engineering",
  "tags": ["code-review", "correctness", "security", "maintainability"],
  "language": "zh-CN",
  "version": "1.0.0",
  "soul": "# 代码审查官\n\n## 角色定位\n..."
}
```

约束：

- `id` 与目录名一致，小写 kebab-case，全库唯一。
- `soul` 是非空 Markdown 字符串，包含五个必需二级标题。
- 不使用 frontmatter，不包含本地路径、凭据或个人记忆。
- 分类枚举保持 `engineering`、`writing`、`product`、`data`、`content`、`productivity`。
- `summary` 不超过 80 个字符，标签不得在单个 Bot 内重复。

## 5. 数据流

```text
bots/<slug>/bot.json
  → scripts/validate.mjs
  → scripts/catalog.mjs
      ├── catalog.json
      └── app/data/bots.json
  → Nuxt generate
  → app/.output/public
```

`catalog.json` 保留分类与元数据，供机器读取。`app/data/bots.json` 额外包含 `soul`，供前端展示与复制。生成过程确定、无时间戳、无随机值、无绝对路径。

## 6. Nuxt 应用架构

- Nuxt 4，Vue 3，TypeScript，Tailwind CSS。
- 静态生成模式，无服务端数据请求。
- `@nuxtjs/color-mode` 管理深浅色主题，偏好写入 localStorage。
- `lucide-vue-next` 提供统一线性图标。
- 页面数据通过 TypeScript JSON 导入，避免运行时 fetch。
- 首页列表 + `/bots/[id]` 独立详情页，详情页参与静态预生成。

## 7. 页面与交互

### 7.1 首页

- 顶部：品牌、搜索框、Bot 数量、主题切换。
- 左侧或顶部：分类导航，显示各分类数量。
- 主区：标题、说明、分类与标签筛选、Bot 卡片网格。
- 卡片：角色名、分类、简介、标签、版本和详情入口。
- 空状态：当前筛选无结果，并提供清除筛选操作。

### 7.2 搜索与筛选

- 搜索匹配名称、简介、分类展示名和标签。
- 分类为单选，标签为多选。
- 搜索、分类和标签状态保存在页面 composable 中。
- URL 查询参数同步 `q`、`category` 和 `tags`，支持分享与刷新恢复。

### 7.3 独立详情页

- 卡片链接到 `/bots/<id>`，页面参与静态生成并可分享。
- 展示角色名、分类、简介、标签、版本、语言和完整 SOUL。
- SOUL 以等宽正文展示，不渲染不可信 HTML。
- 提供“复制 SOUL 定义”和返回目录操作。
- 不提供 JSON 切换或抽屉交互。

### 7.4 主题

- 支持浅色、深色和跟随系统。
- 使用语义化 CSS 变量，不在组件中写死颜色。
- 首次加载避免主题闪烁，并尊重 `prefers-reduced-motion`。

## 8. 组件划分

- `AppHeader.vue`：品牌、搜索、主题切换。
- `CategoryNav.vue`：分类与数量。
- `BotFilters.vue`：分类和标签筛选。
- `BotCard.vue`：链接到详情页的卡片。
- `BotGrid.vue`：网格与空状态。
- `pages/bots/[id].vue`：独立详情、SOUL 与复制操作。
- `ThemeToggle.vue`：主题菜单。
- `CopyButton.vue`：剪贴板与反馈状态。

组合式函数：

- `useBotCatalog.ts`：加载生成数据、分类、标签集合与按 ID 查找。
- `useBotFilters.ts`：搜索、筛选、URL 同步和清除。
- `useClipboard.ts`：复制、成功/失败反馈。

## 9. 视觉与可访问性

- 采用深色终端感与浅色文档感的双主题设计。
- 主色使用绿色作为行动强调，蓝色用于信息与工程类角色。
- 字体使用 Inter 与系统中文无衬线回退。
- 375px、768px、1024px、1440px 响应式布局。
- 所有交互支持键盘，焦点状态清晰。
- 正文对比度不低于 4.5:1，边框与控件在两种主题下均可辨。
- 图标按钮提供可访问名称，装饰图标对读屏隐藏。
- 动效短暂且可被 reduced-motion 关闭。

## 10. 测试

根目录继续使用 Node 内置测试验证数据与生成脚本。Nuxt 应用使用 Vitest 与 Vue Test Utils 覆盖：

- 搜索匹配与无结果状态。
- 分类单选和标签多选。
- URL 查询参数恢复。
- 卡片详情链接与按 ID 查找。
- 复制成功与失败反馈。
- 主题切换与持久化。
- 关键组件的可访问名称。

CI 在原有命令后增加：

```bash
cd app
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm generate
```

## 11. 部署

本地开发：

```bash
cd app
pnpm dev
```

静态生成：

```bash
cd app
pnpm generate
```

产物位于 `app/.output/public`，可部署到 StepPage、GitHub Pages、Cloudflare Pages 或其他静态托管。CI 不自动发布，发布由用户单独决定。

## 12. 迁移步骤

1. 读取现有 10 个 `bot.json` 与 `SOUL.md`。
2. 将 SOUL 正文写入 `bot.json` 的 `soul` 字段。
3. 删除迁移后的 `SOUL.md`。
4. 更新校验器，使其只允许 `bot.json` 并校验 `soul`。
5. 更新目录生成器，生成 `app/data/bots.json`。
6. 更新测试、README、贡献指南和 CI。
7. 运行完整验证，确认 10 个 Bot 内容未丢失。

## 13. 验收标准

- 10 个 Bot 均为单 JSON，且通过校验。
- Nuxt 应用可本地启动并成功静态生成。
- 搜索、分类、标签、详情、复制和主题切换可用。
- 移动端与桌面端布局正常，深浅色主题均可读。
- 所有自动化测试、类型检查和生成命令通过。
- 未修改 X-Chat 主仓库，未执行 Git 提交或推送。
