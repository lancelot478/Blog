import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "关于",
  description: "关于我",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold tracking-tight">关于</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-muted-foreground">
          这里是关于页面，后续会补充更多内容。
        </p>
      </div>
    </div>
  );
}
