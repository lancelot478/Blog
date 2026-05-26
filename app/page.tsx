import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <section className="flex flex-col items-center justify-center gap-6 py-24 text-center md:py-32">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          你好，我是{" "}
          <span className="text-muted-foreground">gexianglin</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          这里是我的个人技术博客，记录学习与思考。
        </p>
        <Link href="/blog">
          <Button variant="outline" size="lg">
            阅读文章
            <ArrowRight data-icon="inline-end" className="size-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
