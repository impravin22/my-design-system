import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

// Built output: the registry sources, the docs copy, and the static export that GitHub Pages serves.
const roots = ["packages/registry/public/r", "apps/docs/public/r", "apps/docs/public/llms.txt", "apps/docs/out"];
const scanned = /\.(json|txt|html|xml)$/;
const banned = /localhost|127\.0\.0\.1/i;
const failures = [];

async function walk(target) {
  const info = await stat(target);
  if (info.isDirectory()) {
    const entries = await readdir(target);
    for (const entry of entries) await walk(path.join(target, entry));
    return;
  }
  if (!scanned.test(target)) return;
  const text = await readFile(target, "utf8");
  if (banned.test(text)) failures.push(target);
}

for (const root of roots) {
  try {
    await walk(root);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Missing build output ${root}: ${message}`);
    process.exit(1);
  }
}

if (failures.length > 0) {
  console.error("Loopback hosts are not allowed in the registry, llms.txt, or the export:");
  for (const file of failures) console.error(`- ${file}`);
  process.exit(1);
}

// The registry, llms.txt and the exported pages must all name the same origin.
const registryIndex = JSON.parse(await readFile("apps/docs/out/r/index.json", "utf8"));
const llms = await readFile("apps/docs/out/llms.txt", "utf8");
const home = await readFile("apps/docs/out/index.html", "utf8");
const origins = {
  "r/index.json homepage": registryIndex.homepage,
  "llms.txt Site": llms.match(/^Site: (\S+)$/m)?.[1],
  "index.html og:url": home.match(/<meta property="og:url" content="([^"]+)"/)?.[1],
};
// Page URLs carry the trailing slash the static export emits; the origin itself does not.
const distinct = new Set(Object.values(origins).map((value) => value?.replace(/\/+$/, "")));
if (distinct.size !== 1 || distinct.has(undefined)) {
  console.error("The registry, llms.txt and the docs disagree on the site origin:");
  for (const [where, origin] of Object.entries(origins)) console.error(`- ${where}: ${origin ?? "missing"}`);
  process.exit(1);
}

const [origin] = distinct;
// Same normalisation as apps/docs/lib/base-path.ts: empty serves the export at the root.
const rawBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim();
const basePath = !rawBasePath || rawBasePath === "/" ? "" : `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`;
if (!home.includes(`"${basePath}/_next/`)) {
  console.error(`index.html does not load its assets from the base path "${basePath}".`);
  process.exit(1);
}

// GitHub Pages picks the content type from the file extension, so the share image needs one.
const exported = await readdir("apps/docs/out", { recursive: true });
const pages = exported.filter((file) => file.endsWith("index.html") && !/(^|\/)(404|_not-found)\//.test(file));
const shareImages = new Set();
for (const file of pages) {
  const html = await readFile(path.join("apps/docs/out", file), "utf8");
  const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (!image?.startsWith(`${origin}/`) || !/\.(png|jpg)(\?|$)/.test(image)) {
    console.error(`${file}: og:image must be a .png or .jpg on the site. Found ${image ?? "none"}.`);
    process.exit(1);
  }
  // With a base path the export is the published site, so the image must sit under that path too.
  if (basePath && !new URL(image).pathname.startsWith(`${basePath}/`)) {
    console.error(`${file}: og:image ${image} is not under the base path ${basePath}.`);
    process.exit(1);
  }
  shareImages.add(image.slice(origin.length + 1).split("?")[0]);
}
// The favicon repeats the header's mark and the theme's blues, so it must not drift from either.
const markPath = (await readFile("apps/docs/components/system-mark.tsx", "utf8")).match(/"(M[^"]+Z)"/)?.[1];
const { blue } = JSON.parse(await readFile("packages/tokens/src/tokens/base.tokens.json", "utf8")).color;
const favicon = await readFile("apps/docs/out/icon.svg", "utf8");
for (const part of [markPath, blue["700"].$value, blue["400"].$value]) {
  if (!part || !favicon.includes(part)) {
    console.error(`icon.svg does not match the mark or the palette: ${part ?? "no path in system-mark.tsx"}.`);
    process.exit(1);
  }
}

const icons = [...home.matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"?]+)/g)].map((match) => match[1]);
for (const icon of ["favicon.ico", "icon.svg", "apple-icon.png"]) {
  if (!icons.includes(`${basePath}/${icon}`)) {
    console.error(`index.html does not link ${basePath}/${icon}.`);
    process.exit(1);
  }
}
for (const file of [...shareImages, "icon.svg", "apple-icon.png", "favicon.ico"]) {
  try {
    await stat(path.join("apps/docs/out", file));
  } catch {
    console.error(`The export is missing ${file}.`);
    process.exit(1);
  }
}

console.log(`Localhost guard passed. Registry, llms.txt and docs agree on ${origin}.`);
