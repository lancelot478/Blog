export const siteConfig = {
  name: "Blog",
  description: "个人技术博客 — 记录学习与思考",
  url: "https://example.com",
  author: {
    name: "gexianglin",
    github: "https://github.com/gexianglin",
  },
  nav: [
    { title: "首页", href: "/" },
    { title: "博客", href: "/blog" },
    { title: "关于", href: "/about" },
  ],
} as const;
