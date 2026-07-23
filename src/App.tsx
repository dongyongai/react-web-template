const toolchain = [
  { name: "pnpm", url: "https://pnpm.io/" },
  { name: "Vite", url: "https://vite.dev/" },
  { name: "React", url: "https://react.dev/" },
  { name: "TypeScript", url: "https://www.typescriptlang.org/" },
  { name: "Biome", url: "https://biomejs.dev/" },
  { name: "Vitest", url: "https://vitest.dev/" },
];

const principles = [
  {
    number: "01",
    title: "少而明确",
    body: "Biome 统一格式化、Lint 与导入整理；TypeScript 编译器只负责它最擅长的类型检查。",
  },
  {
    number: "02",
    title: "默认严格",
    body: "严格类型配置、零警告质量门禁与可重复的锁文件，让问题尽量在提交前暴露。",
  },
  {
    number: "03",
    title: "按需生长",
    body: "只保留通用工程骨架。路由、状态管理与数据请求方案留给真实业务需求决定。",
  },
];

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="React Web Template 首页">
          <span className="brand-mark" aria-hidden="true">
            RW
          </span>
          <span>React Web Template</span>
        </a>
        <a className="text-link" href="#start">
          开始使用 <span aria-hidden="true">↘</span>
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Opinionated where it matters · Flexible everywhere else</p>
            <h1 id="hero-title">
              从业务代码开始，
              <br />
              而不是从工具配置开始。
            </h1>
            <p className="hero-description">
              一套克制、严格、可长期维护的 React
              工程起点。为独立开发者和小团队准备，也为未来演进留出空间。
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#start">
                查看启动命令
              </a>
              <a className="button button-secondary" href="#principles">
                了解设计原则
              </a>
            </div>
          </div>

          <aside className="stack-card" aria-label="模板技术栈">
            <div className="stack-card-header">
              <span>toolchain.config</span>
              <span className="status">ready</span>
            </div>
            <div className="stack-list">
              {toolchain.map((tool, index) => (
                <a
                  className="stack-row"
                  href={tool.url}
                  key={tool.name}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="stack-index">{String(index + 1).padStart(2, "0")}</span>
                  <span>{tool.name}</span>
                  <span className="stack-check" title="打开官方网站">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <section className="principles" id="principles" aria-labelledby="principles-title">
          <div className="section-heading">
            <p className="eyebrow">Template principles</p>
            <h2 id="principles-title">工程选择应该减少摩擦，而不是制造仪式。</h2>
          </div>
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-card" key={principle.number}>
                <span className="principle-number">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="start-panel" id="start" aria-labelledby="start-title">
          <div>
            <p className="eyebrow">Three commands to green</p>
            <h2 id="start-title">安装、开发、验证。</h2>
            <p>克隆模板后无需理解全部配置。先运行，再按业务需求增量修改。</p>
          </div>
          <pre>
            <code>
              <span>pnpm install</span>
              <span>pnpm dev</span>
              <span>pnpm validate</span>
            </code>
          </pre>
        </section>
      </main>

      <footer>
        <span>React Web Template · 2026</span>
        <span>Decisions documented in docs/adr</span>
      </footer>
    </div>
  );
}

export default App;
