import { ThemeApply } from "@/components/theme-card";
import { pageUrl } from "@/lib/site";
import { themes } from "@impravin22/tokens";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Themes",
  description: "Light, Dark, High contrast, and the Blend n Bubbles brand theme.",
  alternates: { canonical: pageUrl("/themes") },
};

export default function ThemesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Themes</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Base tokens hold raw color, type, and space. Semantic tokens alias those values per theme. Component tokens
        alias the semantic layer, so a brand palette reaches every control without a code change. Set{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 text-sm">data-theme</code> on the document element.
      </p>
      <ul className="mt-10 grid gap-4 md:grid-cols-2">
        {themes.map((theme) => (
          <li key={theme.id} className="rounded-xl border border-border bg-card p-5 text-card-foreground">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">{theme.label}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{theme.description}</p>
              </div>
              <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs whitespace-nowrap">
                {theme.builtin ? "Built-in" : "Brand"}
              </span>
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">data-theme=&quot;{theme.id}&quot;</p>
            <ThemeApply id={theme.id} label={theme.label} />
          </li>
        ))}
      </ul>
    </main>
  );
}
