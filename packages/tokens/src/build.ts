import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileTokens } from "./compile";

const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");

const { tokensCss, themeCss, resolved } = await compileTokens();

await mkdir(distDir, { recursive: true });
await writeFile(path.join(distDir, "tokens.css"), tokensCss);
await writeFile(path.join(distDir, "theme.css"), themeCss);

const summary = Object.fromEntries(
  resolved.map((theme) => [theme.theme.id, Object.fromEntries(theme.tokens)]),
);
await writeFile(path.join(distDir, "resolved.json"), `${JSON.stringify(summary, null, 2)}\n`);

console.log(`Wrote tokens for ${resolved.map((theme) => theme.theme.id).join(", ")}.`);
