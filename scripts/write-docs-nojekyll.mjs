import { statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const outDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../apps/docs/out");
statSync(outDir);
const file = path.join(outDir, ".nojekyll");
writeFileSync(file, "");
console.log("Wrote apps/docs/out/.nojekyll");
