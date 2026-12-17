import { ComponentNav } from "@/components/component-nav";
import { ComponentPreview } from "@/components/previews";
import { PropsTable } from "@/components/props-table";
import { shareImage } from "@/lib/share-image";
import { pageUrl } from "@/lib/site";
import { componentApi } from "@impravin22/ui/api";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return componentApi.map((component) => ({ slug: component.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const component = componentApi.find((item) => item.slug === slug);
  if (!component) return { title: "Component" };
  return {
    title: component.name,
    description: component.description,
    alternates: { canonical: pageUrl(`/components/${component.slug}`) },
    // A page's openGraph replaces the layout's, so the share image is named again.
    openGraph: {
      title: component.name,
      description: component.description,
      images: [shareImage],
    },
  };
}

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const component = componentApi.find((item) => item.slug === slug);
  if (!component) notFound();

  return (
    <main className="mx-auto grid w-full min-w-0 max-w-6xl grid-cols-[minmax(0,1fr)] gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <ComponentNav current={component.slug} />
      </aside>
      <article className="min-w-0">
        <p className="font-mono text-xs text-muted-foreground">@impravin22/ui</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{component.name}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{component.description}</p>
        <section className="mt-8" aria-labelledby="preview-heading">
          <h2 id="preview-heading" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Preview
          </h2>
          <div className="mt-3 min-w-0 max-w-full rounded-xl border border-border bg-background p-4 sm:p-6">
            <ComponentPreview slug={component.slug} />
          </div>
        </section>
        <section className="mt-10" aria-labelledby="props-heading">
          <h2 id="props-heading" className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Props
          </h2>
          <div className="mt-3">
            <PropsTable component={component} />
          </div>
        </section>
      </article>
    </main>
  );
}
