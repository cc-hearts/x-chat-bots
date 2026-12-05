# X-Chat Bots 展示应用实施计划

- 日期：2026-12-05
- 状态：已获用户批准，直接实施
- 设计文档：`docs/superpowers/specs/2026-12-05-x-chat-bots-web-design.md`

## 1. 实施目标

在现有内容仓库中增加 `app/` Nuxt 4 静态应用，并将 10 个 Bot 迁移为单一 JSON 数据源。交付目录、搜索、分类与标签筛选、独立详情页、复制 SOUL、深浅色主题、测试和静态构建。

## 2. 约束

- 不修改 X-Chat 主仓库。
- 不提供管理后台、数据库、登录或在线模型调用。
- 不保留 `SOUL.md` 作为长期数据源。
- 不执行 Git 初始化、提交或推送。
- 前端只消费生成后的 `app/data/bots.json`。
- 所有交互需支持键盘、移动端和 reduced-motion。

## 3. 阶段 1：迁移单 JSON 并更新根工具链

1. 读取 10 个 `bot.json` 与 `SOUL.md`。
2. 将 SOUL 正文写入 `bot.json` 的 `soul` 字段，保持其余元数据不变。
3. 删除迁移后的 `SOUL.md`。
4. 更新 `scripts/validate.mjs`：
   - Bot 目录只允许 `bot.json`。
   - 校验 `soul` 非空、无 frontmatter、包含五个必需标题。
5. 更新 `scripts/catalog.mjs`：
   - 生成 `catalog.json`。
   - 生成 `app/data/bots.json`，包含完整 `soul`。
   - `--check` 同时检查两个产物。
6. 更新 Node 测试，覆盖单 JSON 格式和新生成产物。
7. 更新 README、贡献指南和 CI。

完成标准：10 个 Bot 迁移后内容不丢失，根目录测试与校验全部通过。

## 4. 阶段 2：搭建 Nuxt 应用

1. 创建 `app/package.json`，配置 `dev`、`generate`、`preview`、`test`、`typecheck`。
2. 安装 Nuxt 4、Vue、TypeScript、Tailwind CSS、`@nuxtjs/color-mode`、`lucide-vue-next`。
3. 安装开发依赖 Vitest、Vue Test Utils、jsdom。
4. 创建 `nuxt.config.ts`，启用静态生成、Color Mode、Tailwind 和测试配置。
5. 创建 `app.vue`、`pages/index.vue`、`assets/css/main.css` 与基础类型。

完成标准：`pnpm dev` 可启动，`pnpm typecheck` 可通过。

## 5. 阶段 3：实现目录数据与筛选状态

1. 创建 `useBotCatalog.ts`，导入生成 JSON 并提供分类、标签集合。
2. 创建 `useBotFilters.ts`：
   - 关键词搜索。
   - 分类单选。
   - 标签多选。
   - URL 查询参数同步与恢复。
   - 清除筛选。
3. 创建 `AppHeader.vue`、`CategoryNav.vue`、`BotFilters.vue`。
4. 创建 `BotCard.vue` 与 `BotGrid.vue`，包含空状态。

完成标准：搜索、分类、标签和 URL 恢复行为正确。

## 6. 阶段 4：实现详情、复制与主题

1. 将 Bot 卡片改为链接到 `/bots/<id>` 的 `NuxtLink`。
2. 创建 `pages/bots/[id].vue`，展示元数据与完整 SOUL，并参与静态预生成。
3. 创建 `useClipboard.ts` 与 `CopyButton.vue`，处理成功和失败反馈。
4. 创建 `ThemeToggle.vue`，支持浅色、深色和跟随系统。
5. 在首页与详情页组合组件。

完成标准：列表点击进入独立详情页，复制和主题切换可用。

## 7. 阶段 5：视觉、响应式与可访问性

1. 使用语义化 CSS 变量定义双主题颜色、间距、圆角、边框和阴影。
2. 实现 375px、768px、1024px、1440px 响应式布局。
3. 添加清晰焦点态、悬停态和 pressed 态。
4. 为图标按钮添加可访问名称，装饰图标隐藏于读屏。
5. 尊重 `prefers-reduced-motion`，避免布局抖动。
6. 验证深浅色主题对比度。

完成标准：桌面与移动端视觉正常，键盘可完成主要操作。

## 8. 阶段 6：测试与 CI

1. 为筛选逻辑、URL 恢复、详情链接、复制和主题编写 Vitest 测试。
2. 为关键组件编写 Vue Test Utils 测试。
3. 更新 GitHub Actions：
   - 根目录 Node 测试、校验、目录检查。
   - `app/` 安装锁定依赖、测试、类型检查、静态生成。
4. 运行全部检查并修复问题。

完成标准：根测试、应用测试、类型检查和静态生成全部通过。

## 9. 阶段 7：视觉验收与交付

1. 启动 Nuxt 开发服务器。
2. 使用浏览器检查桌面与 375px 移动端。
3. 检查搜索、筛选、详情页、复制、主题和空状态。
4. 检查浅色与深色模式。
5. 运行 `pnpm generate` 并确认 `.output/public` 生成。
6. 报告变更文件、验证结果和未执行的 Git/部署操作。

## 10. 实施顺序

```text
单 JSON 迁移与根工具链
  → Nuxt 脚手架
  → 目录与筛选
  → 详情、复制、主题
  → 视觉与响应式
  → 测试与 CI
  → 浏览器验收与静态构建
```
