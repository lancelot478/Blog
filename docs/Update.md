## 变更记录

### 2026-05-26 — 初始化基础框架

- 使用 `create-next-app` 初始化 Next.js 16 + TypeScript + Tailwind CSS v4 项目
- 集成 shadcn/ui（button, sheet, separator 组件）
- 集成 next-themes 实现暗黑/亮色模式切换
- 创建布局组件：Header（响应式导航栏）、Footer、ThemeProvider、ThemeToggle
- 创建页面：首页（Hero）、博客列表页（占位）、关于页面（占位）
- 创建站点配置 `config/site.ts`
- 创建预留目录：content/posts、hooks