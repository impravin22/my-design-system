import { githubUrl } from "@/lib/site";
import Link from "next/link";
import { SystemMark } from "./system-mark";
import { ThemeSwitcher } from "./theme-switcher";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <SystemMark className="size-6 text-primary" />
            My Design System
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/components" className="hover:text-foreground">
              Components
            </Link>
            <Link href="/themes" className="hover:text-foreground">
              Themes
            </Link>
            <Link href="/templates" className="hover:text-foreground">
              Templates
            </Link>
            <a href={githubUrl} className="hover:text-foreground">
              GitHub
            </a>
          </nav>
        </div>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
