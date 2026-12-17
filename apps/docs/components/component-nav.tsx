import { componentApi } from "@impravin22/ui/api";
import Link from "next/link";

export function ComponentNav({ current }: { current?: string }) {
  return (
    <nav aria-label="Components" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
      {componentApi.map((component) => {
        const active = component.slug === current;
        return (
          <Link
            key={component.slug}
            href={`/components/${component.slug}`}
            aria-current={active ? "page" : undefined}
            className="shrink-0 rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
          >
            {component.name}
          </Link>
        );
      })}
    </nav>
  );
}
