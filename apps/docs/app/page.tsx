import { componentApi } from "@impravin22/ui/api";
import { githubUrl, getSiteUrl, pageUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Overview",
  description: "Tokens, themes, and accessible components for product interfaces.",
  alternates: { canonical: pageUrl("/") },
};

const swatches = [
  ["Primary", "bg-primary"],
  ["Secondary", "bg-secondary"],
  ["Accent", "bg-accent"],
  ["Destructive", "bg-destructive"],
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium tracking-[0.18em] text-primary uppercase">Ink, milk, and amber</p>
      <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
        A design system that changes brand without changing components.
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Three token layers compile into CSS variables and Tailwind theme mappings. Twenty components read those
        variables, so Light, Dark, High contrast, and the Blend n Bubbles brand all restyle the same code.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/components"
          className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
        >
          Browse components
        </Link>
        <a
          href={githubUrl}
          className="inline-flex h-11 items-center rounded-md border border-border px-5 text-sm font-medium"
        >
          View on GitHub
        </a>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map(([label, tone]) => (
          <li key={label} className="overflow-hidden rounded-xl border border-border">
            <div className={`${tone} h-20`} />
            <p className="px-3 py-2 text-sm font-medium">{label}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        <article className="rounded-xl border border-border bg-card p-5 text-card-foreground">
          <h2 className="text-lg font-semibold">20 components</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Buttons, fields, overlays, and navigation, each with a live preview and a props table generated from the
            component source.
          </p>
        </article>
        <article className="rounded-xl border border-border bg-card p-5 text-card-foreground">
          <h2 className="text-lg font-semibold">Plug-in brands</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Blend n Bubbles is a semantic token file registered beside the built-in themes. No component imports the
            brand.
          </p>
        </article>
        <article className="rounded-xl border border-border bg-card p-5 text-card-foreground">
          <h2 className="text-lg font-semibold">Copy-in registry</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Install a component from {getSiteUrl()}/r/button.json. The registry origin comes from REGISTRY_URL.
          </p>
        </article>
      </section>
      <p className="mt-10 text-sm text-muted-foreground">{componentApi.length} documented components.</p>
    </main>
  );
}
