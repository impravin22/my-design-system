import { existsSync, readFileSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentApi } from "@impravin22/ui/api";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const uiSrc = path.join(repoRoot, "packages/ui/src");
const registryDir = path.join(repoRoot, "packages/registry/public/r");
const docsRegistryDir = path.join(repoRoot, "apps/docs/public/r");
const themeCssPath = path.join(repoRoot, "packages/tokens/dist/theme.css");
const llmsPath = path.join(repoRoot, "apps/docs/public/llms.txt");
const registryLlmsPath = path.join(repoRoot, "packages/registry/public/llms.txt");

const DEFAULT_SITE_URL = "https://impravin22.github.io/my-design-system";
const GITHUB_URL = "https://github.com/impravin22/my-design-system";

function siteUrl(): string {
  const value = (process.env.REGISTRY_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL)
    .trim()
    .replace(/\/$/, "");
  if (/localhost|127\.0\.0\.1/i.test(value)) {
    throw new Error(`REGISTRY_URL must be a public production origin. Received "${value}".`);
  }
  return value;
}

function resolveLocal(fromFile: string, specifier: string): string {
  const base = path.resolve(path.dirname(fromFile), specifier);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")];
  const found = candidates.find((candidate) => existsSync(candidate) && !candidate.endsWith(".d.ts"));
  if (!found) throw new Error(`Cannot resolve ${specifier} from ${path.relative(repoRoot, fromFile)}.`);
  return found;
}

function relativeUi(file: string): string {
  return path.relative(uiSrc, file).replaceAll("\\", "/");
}

function publicSlug(file: string): string | undefined {
  const match = relativeUi(file).match(/^components\/([a-z0-9-]+)\.tsx$/);
  return match?.[1];
}

function aliasFor(file: string): string {
  const relative = relativeUi(file);
  if (relative === "lib/cn.ts") return "@/lib/utils";
  if (relative.startsWith("lib/")) return `@/lib/${relative.slice("lib/".length).replace(/\.tsx?$/, "")}`;
  if (relative.startsWith("components/")) {
    return `@/components/ui/${relative.slice("components/".length).replace(/\.tsx?$/, "")}`;
  }
  throw new Error(`No registry alias for ${relative}.`);
}

function targetFor(file: string): string {
  const relative = relativeUi(file);
  if (relative === "lib/cn.ts") return "lib/utils.ts";
  if (relative.startsWith("lib/")) return relative;
  if (relative.startsWith("components/")) return `components/ui/${relative.slice("components/".length)}`;
  throw new Error(`No registry target for ${relative}.`);
}

function fileType(target: string): "registry:ui" | "registry:lib" {
  return target.startsWith("components/ui/") && target.endsWith(".tsx") && !target.endsWith(".api.tsx")
    ? "registry:ui"
    : "registry:lib";
}

function rewriteSource(source: string, file: string): string {
  return source.replace(/from "(\.[^"]+)"/g, (_match, specifier: string) => {
    const resolved = resolveLocal(file, specifier);
    return `from "${aliasFor(resolved)}"`;
  });
}

function npmDependencies(source: string): string[] {
  const deps = new Set<string>();
  for (const match of source.matchAll(/from "([^."][^"]*)"/g)) {
    const specifier = match[1];
    if (!specifier || specifier.startsWith("@/")) continue;
    if (specifier === "react" || specifier.startsWith("react/")) continue;
    if (specifier.startsWith("@base-ui/react")) deps.add("@base-ui/react");
    else deps.add(specifier);
  }
  return [...deps].sort();
}

interface RegistryFile {
  path: string;
  type: "registry:ui" | "registry:lib" | "registry:theme";
  target: string;
  content: string;
}

function collectComponent(slug: string): { files: RegistryFile[]; dependencies: string[]; registryDependencies: string[] } {
  const entry = path.join(uiSrc, "components", `${slug}.tsx`);
  const files: RegistryFile[] = [];
  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();
  const seen = new Set<string>();

  const visit = (file: string) => {
    if (seen.has(file)) return;
    const slugOfFile = publicSlug(file);
    if (slugOfFile && slugOfFile !== slug) {
      registryDependencies.add(slugOfFile);
      return;
    }
    seen.add(file);
    const source = rewriteSource(readSync(file), file);
    for (const dependency of npmDependencies(source)) dependencies.add(dependency);
    for (const match of readSync(file).matchAll(/from "(\.[^"]+)"/g)) {
      const specifier = match[1];
      if (!specifier) continue;
      visit(resolveLocal(file, specifier));
    }
    const target = targetFor(file);
    files.push({
      path: target,
      type: fileType(target),
      target,
      content: source,
    });
  };

  visit(entry);
  return {
    files,
    dependencies: [...dependencies].sort(),
    registryDependencies: [...registryDependencies].sort(),
  };
}

function readSync(file: string): string {
  return readFileSync(file, "utf8");
}

async function writeJson(dir: string, name: string, value: unknown) {
  await writeFile(path.join(dir, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`);
}

const origin = siteUrl();
const utilsSource = rewriteSource(await readFile(path.join(uiSrc, "lib/cn.ts"), "utf8"), path.join(uiSrc, "lib/cn.ts"));
const themeSource = await readFile(themeCssPath, "utf8");

const items = [
  {
    name: "utils",
    type: "registry:lib" as const,
    title: "cn",
    description: "clsx and tailwind-merge helper used by every component.",
    dependencies: ["clsx", "tailwind-merge"],
    registryDependencies: [] as string[],
    files: [
      {
        path: "lib/utils.ts",
        type: "registry:lib" as const,
        target: "lib/utils.ts",
        content: utilsSource,
      },
    ],
  },
  {
    name: "theme",
    type: "registry:style" as const,
    title: "Theme",
    description: "Generated CSS variables and Tailwind CSS v4 @theme mappings for every built-in and brand theme.",
    dependencies: [] as string[],
    registryDependencies: [] as string[],
    files: [
      {
        path: "styles/theme.css",
        type: "registry:theme" as const,
        target: "styles/theme.css",
        content: themeSource,
      },
    ],
  },
  ...componentApi.map((component) => {
    const collected = collectComponent(component.slug);
    return {
      name: component.slug,
      type: "registry:ui" as const,
      title: component.name,
      description: component.description,
      dependencies: collected.dependencies,
      registryDependencies: collected.files.some((file) => file.content.includes('from "@/lib/utils"'))
        ? ["utils", ...collected.registryDependencies.filter((dependency) => dependency !== "utils")]
        : collected.registryDependencies,
      files: collected.files,
    };
  }),
];

const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "@impravin22",
  homepage: origin,
  items: items.map((item) => ({
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    files: item.files.map((file) => ({ path: file.path, type: file.type })),
  })),
};

await rm(registryDir, { recursive: true, force: true });
await rm(docsRegistryDir, { recursive: true, force: true });
await mkdir(registryDir, { recursive: true });
await mkdir(docsRegistryDir, { recursive: true });
await mkdir(path.dirname(llmsPath), { recursive: true });

await writeJson(registryDir, "index", index);
await writeJson(docsRegistryDir, "index", index);

for (const item of items) {
  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    files: item.files,
  };
  await writeJson(registryDir, item.name, payload);
  await writeJson(docsRegistryDir, item.name, payload);
}

const pageUrl = (pathname: string) => {
  if (pathname === "/" || pathname === "") return `${origin}/`;
  const route = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${origin}${route.replace(/\/+$/, "")}/`;
};

const componentLines = componentApi
  .map((component) => `- [${component.name}](${pageUrl(`/components/${component.slug}`)}): ${component.description}`)
  .join("\n");

const llms = `# My Design System

> Accessible React 19 components, a three-layer W3C token pipeline, and a shadcn-compatible registry.

Source: ${GITHUB_URL}
Site: ${origin}

## Docs

- [Overview](${pageUrl("/")}): tokens, themes, and installation
- [Themes](${pageUrl("/themes")}): Light, Dark, High contrast, and the Blend n Bubbles brand
- [Components](${pageUrl("/components")}): live previews and props

## Registry

- [Index](${origin}/r/index.json)

## Components

${componentLines}
`;

await writeFile(llmsPath, llms);
await writeFile(registryLlmsPath, llms);
console.log(`Registry written for ${origin} (${items.length} items).`);
