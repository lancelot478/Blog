import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-2 px-4 py-8 text-sm text-muted-foreground sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.author.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
