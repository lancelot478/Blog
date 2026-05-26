# Blog 项目文档

## 技术栈

- **框架**: Next.js 16 (App Router, Turbopack)
- **语言**: TypeScript 5.x
- **样式**: Tailwind CSS v4 + shadcn/ui
- **主题**: next-themes（暗黑/亮色模式，跟随系统）
- **包管理**: pnpm 10+

## 项目结构

```
Blog/
├── app/                        # Next.js App Router 页面
│   ├── layout.tsx              # 全局布局（ThemeProvider + Header + Footer）
│   ├── page.tsx                # 首页（Hero 区域）
│   ├── globals.css             # 全局样式 + shadcn/ui 主题变量（oklch）
│   ├── blog/
│   │   └── page.tsx            # 博客列表页（占位）
│   └── about/
│       └── page.tsx            # 关于页面（占位）
├── components/                 # 可复用组件
│   ├── layout/                 # 布局组件
│   │   ├── header.tsx          # 导航栏（桌面导航 + 移动端 Sheet 侧边栏）
│   │   ├── footer.tsx          # 页脚（版权信息）
│   │   ├── theme-provider.tsx  # next-themes ThemeProvider 封装
│   │   └── theme-toggle.tsx    # 暗黑/亮色模式切换按钮（Sun/Moon 图标）
│   └── ui/                     # shadcn/ui 组件
│       ├── button.tsx          # 按钮组件
│       ├── separator.tsx       # 分隔线组件
│       └── sheet.tsx           # 侧边栏弹出组件
├── config/
│   └── site.ts                 # 站点配置（名称、描述、导航链接、作者信息）
├── content/
│   └── posts/                  # MDX 文章内容（待用）
├── hooks/                      # 自定义 React Hooks（待用）
├── lib/
│   └── utils.ts                # 工具函数（cn: clsx + tailwind-merge）
├── public/                     # 静态资源
├── components.json             # shadcn/ui 配置
├── next.config.ts              # Next.js 配置
├── tsconfig.json               # TypeScript 配置
├── postcss.config.mjs          # PostCSS 配置
├── eslint.config.mjs           # ESLint 配置
└── package.json                # 依赖与脚本
```

## 常用命令

```bash
pnpm dev        # 启动开发服务器（http://localhost:3000）
pnpm build      # 生产构建
pnpm start      # 启动生产服务器
pnpm lint       # ESLint 检查
```

## 开发约定

- 页面路由放在 `app/` 目录下，使用 App Router 约定
- 可复用组件放在 `components/` 下，按功能分子目录（layout, ui, blog 等）
- shadcn/ui 组件通过 `pnpm dlx shadcn@latest add <component>` 添加
- 站点级配置集中在 `config/site.ts`
- 样式使用 Tailwind CSS 工具类，主题变量定义在 `app/globals.css`
- 暗黑模式通过 CSS class 策略切换（`dark` 类名）

## 变更记录
- 每次回答问题修改代码框架后（注意不是零星trivial的修改或者零星bug的修复，而是新增feature或者框架修改），记录到docs/Update.md文件中。
