import { githubUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <p>MIT licensed. Tokens and components stay in sync across every theme.</p>
        <a href={githubUrl} className="font-medium text-foreground underline-offset-4 hover:underline">
          github.com/impravin22/my-design-system
        </a>
      </div>
    </footer>
  );
}
