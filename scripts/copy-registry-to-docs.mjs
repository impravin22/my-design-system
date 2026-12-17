import { cp, copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "packages/registry/public");
const destination = path.join(root, "apps/docs/public");

await mkdir(destination, { recursive: true });
await cp(path.join(source, "r"), path.join(destination, "r"), { recursive: true });
await copyFile(path.join(source, "llms.txt"), path.join(destination, "llms.txt"));
