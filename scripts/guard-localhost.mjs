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

console.log(`Localhost guard passed. Registry, llms.txt and docs agree on ${origin}.`);
