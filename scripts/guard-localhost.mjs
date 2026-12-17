import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const roots = ["packages/registry/public/r", "apps/docs/public/r", "apps/docs/public/llms.txt"];
const banned = /localhost|127\.0\.0\.1/i;
const failures = [];

async function walk(target) {
  const info = await stat(target);
  if (info.isDirectory()) {
    const entries = await readdir(target);
    for (const entry of entries) await walk(path.join(target, entry));
    return;
  }
  if (!target.endsWith(".json") && !target.endsWith("llms.txt")) return;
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
  console.error("Loopback hosts are not allowed in the registry or llms.txt:");
  for (const file of failures) console.error(`- ${file}`);
  process.exit(1);
}

console.log("Localhost guard passed.");
