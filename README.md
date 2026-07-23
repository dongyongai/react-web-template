# React Web Template

一套面向长期维护的现代 React 前端模板。它选择少量、职责清晰的工具，并把质量检查固化为可重复的本地命令。

## 技术栈

- pnpm：依赖管理与可复现安装
- Vite：开发服务器与生产构建
- React + TypeScript：UI 与严格类型检查
- Biome：格式化、Lint、导入整理
- Vitest + Testing Library：单元与组件测试

## 开始使用

要求 Node.js 22.12+ 与 pnpm 11+。

```bash
pnpm install
pnpm dev
```

开发服务器默认运行在 `http://localhost:5173`。

## 常用命令

```bash
pnpm check        # 检查格式、Lint 与 imports
pnpm check:write  # 自动应用安全修复和格式化
pnpm typecheck    # 运行 TypeScript 类型检查
pnpm test         # 运行 Vitest
pnpm build        # 类型检查并构建
pnpm validate     # 运行提交前的完整质量门禁
```

## Docker

```bash
docker build -t react-web-template .
docker run --rm -p 8080:80 react-web-template
```

访问 `http://localhost:8080`。

## 目录结构

```text
.
├── docs/adr/             # 架构决策记录
├── src/
│   ├── test/             # 测试初始化
│   ├── App.test.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── biome.json
├── Dockerfile
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

路由、服务端状态、客户端状态、UI 组件库和 API 客户端没有被预装。模板只在需求普遍且稳定的部分做决定，业务能力应在真实项目中按需引入。

## 架构决策

技术选型的背景、备选方案、取舍与 Oxc 观察策略记录在 [docs/adr/0001-frontend-toolchain.md](docs/adr/0001-frontend-toolchain.md)。