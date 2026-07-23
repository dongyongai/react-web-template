# ADR-0001：前端基础工具链

- 状态：Accepted
- 日期：2026-07-23
- 决策者：项目维护者

## 背景

该仓库将作为 React 项目的长期起点，主要服务独立开发者和小团队。模板需要：

- 安装和 CI 执行快速、可复现；
- 默认启用严格类型与基础代码质量规则；
- 尽量减少重叠工具、配置文件和升级面；
- 对常见 React 项目保持足够的生态兼容性；
- 不提前绑定路由、状态管理、请求库或 UI 组件库；
- 保留未来迁移到 Oxc 工具链的可能性。

选型过程重点比较了 npm 与 pnpm、ESLint + Prettier、Biome，以及 Oxlint + Oxfmt。

## 决策

### 1. 使用 pnpm 管理依赖

选择 pnpm，并通过 `packageManager` 字段固定主版本。

理由：

- 内容寻址存储减少多个项目之间的重复磁盘占用；
- 严格依赖布局更容易暴露未声明依赖；
- workspace 能力可以支持模板未来演进为 monorepo；
- 团队已经将 pnpm 作为新前端项目的默认包管理器。

npm 仍然是兼容性最广的方案，但本模板没有旧工具链兼容需求，因此其“Node.js 内置”优势不足以抵消 pnpm 的工程收益。

### 2. 使用 Vite + React + TypeScript

Vite 负责开发服务器和生产构建；React 负责 UI；TypeScript 使用严格模式。

Vite 会快速转译 TypeScript，但不执行完整类型检查。因此：

- 开发与打包由 Vite 完成；
- 类型正确性由官方 TypeScript 编译器 `tsc -b` 负责；
- `pnpm build` 在 Vite 构建前执行类型检查。

不使用 Next.js，因为模板当前没有服务端渲染、React Server Components、文件路由或全栈运行时需求。若具体项目需要这些能力，应在项目级别重新决策，而不是让通用模板承担其复杂度。

### 3. 使用 Biome 统一格式化与静态检查

Biome 同时负责：

- Formatter；
- Linter；
- import organize；
- 编辑器保存时的格式化与安全修复。

选择 Biome 的主要原因不是单项 benchmark，而是它用一个配置和一个 CLI 覆盖了本模板需要的全部通用代码质量能力。`biome check .` 可以作为本地和 CI 的统一入口。

#### 与 ESLint + Prettier 的比较

ESLint + Prettier 拥有最成熟的插件生态和高度可定制能力，适合依赖专用 ESLint 插件、自定义组织规则或既有配置资产的大型团队。

本模板当前没有这些需求。引入两套工具会增加依赖、配置、规则冲突处理和升级成本，因此不作为默认方案。如果未来出现 Biome 无法表达的业务或架构规则，可以引入 ESLint 只执行这些增量规则，而不恢复重叠的格式规则。

#### 与 Oxlint + Oxfmt 的比较

Oxlint + Oxfmt 的职责边界清晰、性能优秀，并且 Oxc 与 Vite/Rolldown 生态方向高度相关，是值得持续关注的方案。

当前仍选择 Biome，原因是：

- Biome 的 formatter、linter、编辑器集成与统一配置已经形成完整工作流；
- 对本模板规模而言，两者性能都足够，极限吞吐不是主要约束；
- Biome 的单入口体验更符合“减少认知和维护成本”的目标；
- 模板应优先采用当前稳定、完整的工作流，而不是提前押注未来整合。

这不是对 Oxc 的否定。Oxc 是明确的观察对象，而不是需要同时安装的补充工具。默认同时运行 Biome 与 Oxlint 会造成规则重叠和重复检查，因此不采用。

### 4. 使用 Vitest 进行单元与组件测试

- Vitest 与 Vite 共享转换和配置语境，用于单元测试与组件测试；
- Testing Library 以用户可见行为为中心测试 React 组件；
- 模板不预装端到端测试工具，具体项目在出现关键浏览器流程后再按需引入。

## 备选方案摘要

| 领域 | 采用 | 主要备选 | 决策依据 |
| --- | --- | --- | --- |
| 包管理 | pnpm | npm | 严格依赖、磁盘效率、workspace |
| 构建 | Vite | Next.js | 模板不预设服务端运行时需求 |
| 格式与 Lint | Biome | ESLint + Prettier、Oxlint + Oxfmt | 单入口、低维护成本、能力足够 |
| 类型检查 | tsc | 仅依赖 Vite 转译 | 只有 tsc 提供完整 TypeScript 类型检查 |
| 单元测试 | Vitest | Jest | 与 Vite 集成、配置更少 |

## 后果

正面影响：

- 新项目安装后只有一条主要质量检查命令；
- 格式、Lint 和 imports 不会由多套工具重复处理；
- 本地、编辑器和 CI 使用同一规则来源；
- 工具职责清晰，后续删除或替换成本可控。

需要接受的限制：

- Biome 无法覆盖全部 ESLint 插件与组织自定义规则；
- Oxfmt 或 Oxlint 的新能力不会自动进入模板；
- 依赖版本升级仍需要通过 `pnpm validate` 验证。

## Oxc 重新评估条件

出现以下任一情况时，创建新的 ADR 重新比较 Biome 与 Oxlint + Oxfmt：

1. Oxfmt 的稳定性、编辑器体验和主流语法覆盖达到模板要求；
2. Oxlint 覆盖项目实际需要而 Biome 缺失的 React、类型感知或架构规则；
3. Vite 官方脚手架或核心工作流把 Oxc 方案作为稳定默认；
4. 仓库规模增长后，Biome 的执行时间成为可测量的 CI 瓶颈；
5. Oxc 方案能在不增加配置复杂度的前提下显著减少依赖或提高诊断质量。

重新评估以真实仓库样例、规则覆盖、编辑器体验和 CI 数据为依据，不仅比较合成 benchmark。

## 参考资料

- [pnpm workspace](https://pnpm.io/workspaces)
- [Vite TypeScript 指南](https://vite.dev/guide/features.html#typescript)
- [Biome Getting Started](https://biomejs.dev/guides/getting-started/)
- [Biome organize imports](https://biomejs.dev/assist/actions/organize-imports/)
- [Oxc formatter](https://oxc.rs/docs/guide/usage/formatter.html)
- [Vitest Guide](https://vitest.dev/guide/)
