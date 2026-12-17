import { pageUrl } from "@/lib/site";
import { componentApi } from "@impravin22/ui/api";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Components",
  description: "Live previews and props for every v1 component.",
  alternates: { canonical: pageUrl("/components") },
};

export default function ComponentsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Components</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Each control is styled with component tokens. Switch the theme in the header and the previews follow.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {componentApi.map((component) => (
          <li key={component.slug}>
            <Link
              href={`/components/${component.slug}`}
              className="block h-full rounded-xl border border-border bg-card p-5 text-card-foreground hover:border-primary"
            >
              <h2 className="text-lg font-semibold">{component.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{component.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
