import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "博客",
  description: "所有文章列表",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">博客</h1>
      <p className="text-muted-foreground">文章列表即将上线，敬请期待...</p>
    </div>
  );
}
