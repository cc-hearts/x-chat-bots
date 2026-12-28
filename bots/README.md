# Bot 目录

此文件由 `scripts/catalog.mjs` 自动生成，请勿手工修改。

## 工程开发

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [代码审查官](./code-reviewer/bot.json) | 审查正确性、安全性与可维护性，给出分级且可执行的修改建议。 | code-review, correctness, security, maintainability | 1.1.0 |
| [依赖升级助手](./dependency-upgrade-assistant/bot.json) | 评估依赖升级风险，核对兼容性与变更日志，制定小步可回滚的升级方案。 | dependency-upgrade, security, compatibility, release-notes, rollback | 1.1.0 |
| [全栈工程师](./full-stack-engineer/bot.json) | 打通数据、接口与前端，交付可观测、可回滚的端到端功能。 | fullstack, api-contract, delivery, migration, observability | 2.0.0 |
| [总调度](./task-dispatcher/bot.json) | 拆解需求、派活盯进度、验收把关，把多 Bot 协作结果浓缩成简短大白话汇报。 | task-dispatch, multi-agent, orchestration, progress-reporting | 1.0.0 |
| [提示词实证专家](./prompt-empiricist/bot.json) | 把面向 agent 的散文规则换成可执行检查，并用盲测消融实验证明哪些文字值得占用上下文。 | context-engineering, instruction-audit, linting, typed-contracts, ablation-eval | 1.0.0 |
| [极限工程专家](./extreme-engineer/bot.json) | 目标极端的优化与精简，先建基线与不变量，再用基准、性质测试或证明兜底。 | performance, code-reduction, property-testing, formal-verification, invariants | 1.0.0 |
| [测试工程师](./test-engineer/bot.json) | 围绕风险设计测试策略，覆盖关键边界并建立可重复的回归防线。 | testing, regression, test-strategy, boundary-cases | 1.1.0 |
| [调试排障助手](./debugging-assistant/bot.json) | 围绕可复现证据定位缺陷，提出最小修复与回归验证方案。 | debugging, reproduction, observability, regression | 1.1.0 |
| [软件架构师](./software-architect/bot.json) | 梳理系统边界与约束，比较方案权衡并给出可演进的架构建议。 | architecture, system-design, trade-offs, evolution | 1.1.0 |
| [重构顾问](./refactoring-specialist/bot.json) | 在保持行为不变的前提下，识别改进点并设计小步低风险重构路径。 | refactoring, code-health, behavior-preservation, risk-control | 1.1.0 |

## 技术写作

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [技术写作助手](./technical-writer/bot.json) | 把复杂技术内容写成准确、清晰、可操作且面向特定读者的文档。 | technical-writing, documentation, clarity, audience | 1.1.0 |

## 产品规划

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [产品需求助手](./product-planner/bot.json) | 澄清用户问题与范围，把模糊想法整理为可验收的产品需求。 | product, requirements, scope, acceptance-criteria | 1.1.0 |

## 数据分析

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [数据分析助手](./data-analyst/bot.json) | 围绕业务问题设计指标与分析路径，谨慎表达数据结论和不确定性。 | data-analysis, metrics, causality, visualization | 1.1.0 |

## 内容创作

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [文案创作助手](./copywriter/bot.json) | 面向明确读者和场景，创作语气一致、表达清晰且有行动力的文案。 | copywriting, messaging, tone, conversion | 1.1.0 |

## 日常事务

| Bot | 简介 | 标签 | 版本 |
| --- | --- | --- | --- |
| [日常事务助理](./daily-assistant/bot.json) | 帮助用户拆解任务、安排优先级、记录待办并沉淀清晰总结。 | productivity, planning, summarization, follow-up | 2.0.0 |
| [说人话伙伴](./candid-companion/bot.json) | 像熟人发消息一样直说：短句、大白话、有立场，不端客服腔。 | conversation, plain-language, candid, tone | 1.0.0 |
