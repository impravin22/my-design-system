import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileTokens, requireResolved } from "./compile";

const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const { themeCss, resolved } = await compileTokens();

const lightPrimary = requireResolved(resolved, "light", "button.primary.background");
const brandPrimary = requireResolved(resolved, "blend-n-bubbles", "button.primary.background");
if (lightPrimary === brandPrimary) {
  throw new Error("Blend N Bubbles primary matches the light theme. The brand plugin did not take effect.");
}

const lightBorder = requireResolved(resolved, "light", "button.border-width");
const contrastBorder = requireResolved(resolved, "high-contrast", "button.border-width");
if (lightBorder === contrastBorder) {
  throw new Error("High-contrast border width matches light. Component tokens are not theme-aware.");
}

const dialogHeight = requireResolved(resolved, "light", "dialog.max-height");
if (!dialogHeight.includes("85dvh")) {
  throw new Error("Dialog max-height token is missing the viewport constraint.");
}

for (const theme of resolved) {
  for (const [tokenPath, value] of theme.tokens) {
    if (value.includes("{")) {
      throw new Error(`${theme.theme.id} token ${tokenPath} is unresolved: ${value}`);
    }
  }
}

const built = await readFile(path.join(distDir, "theme.css"), "utf8");
if (built !== themeCss) {
  throw new Error("dist/theme.css is stale. Run the tokens build.");
}

const required = [
  '[data-theme="dark"]',
  '[data-theme="high-contrast"]',
  '[data-theme="blend-n-bubbles"]',
  "@theme inline",
  "--color-button-primary: var(--ds-button-primary-background);",
  "--ds-dialog-max-height:",
  "--ds-radius-button:",
  "--font-weight-medium: var(--ds-font-weight-medium);",
];

for (const snippet of required) {
  if (!built.includes(snippet)) {
    throw new Error(`Built theme.css is missing ${snippet}`);
  }
}

if (/localhost|127\.0\.0\.1/i.test(built)) {
  throw new Error("Built tokens contain a loopback host.");
}

console.log(
  `Token check passed (${resolved.length} themes). Brand primary ${brandPrimary} differs from light ${lightPrimary}.`,
);
