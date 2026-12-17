# My Design System

A public design system monorepo: three-layer W3C design tokens, twenty accessible React components, a shadcn-compatible registry, and a documentation site.

Repository: [github.com/impravin22/my-design-system](https://github.com/impravin22/my-design-system)

Documentation and registry: [impravin22.github.io/my-design-system](https://impravin22.github.io/my-design-system), hosted on GitHub Pages.

## Stack

- pnpm workspaces and Turborepo
- TypeScript 5.9, strict
- React 19
- Tailwind CSS v4
- `class-variance-authority`
- Accessible primitives from `@base-ui/react`
- Next.js App Router for the docs site
- Vitest, Testing Library, and axe

## Packages

| Package | Role |
| --- | --- |
| `@impravin22/tokens` | `base` → `semantic` → `component` tokens, compiled to CSS variables and Tailwind `@theme` mappings |
| `@impravin22/ui` | Tree-shakeable React components. Source is exported directly. |
| `@impravin22/registry` | Builds `public/r/index.json` and `public/r/<component>.json` |
| `@impravin22/docs` | Live previews, theme switcher, props docs, SEO, and `llms.txt` |

## Themes

Built-in themes are Light, Dark, and High contrast. Blend N Bubbles is a brand plugin: a semantic token file registered in `packages/tokens/src/brands/index.ts`. Its colours are copied from the brand's own site, and `pnpm test` checks them and their WCAG AA contrast. Components never mention the brand. They read component tokens, which alias semantic tokens, which alias the palette.

```html
<html data-theme="blend-n-bubbles">
```

Other values: `light`, `dark`, `high-contrast`.

## Install

```bash
pnpm install
pnpm build
pnpm dev
```

`pnpm build` compiles tokens, writes the registry, and exports the docs site as static files to `apps/docs/out`. The docs are served under the site URL's path, so `pnpm dev` opens at `http://localhost:3000/my-design-system`. `pnpm check` confirms the token output still matches the source. `pnpm test` runs Vitest and axe.

## Registry

`REGISTRY_URL` or `NEXT_PUBLIC_SITE_URL` sets the public origin written into registry JSON, `llms.txt` and the docs. If both are set they must match. The default is `https://impravin22.github.io/my-design-system`. The docs base path follows the URL's path, so a site at a domain root needs no base path. The URL must be public https, with no query, fragment or credentials (`packages/registry/src/site-url.ts`). A loopback host is rejected at build time, and CI fails if `localhost` or `127.0.0.1` appears in the built registry, `llms.txt` or the export, or if they disagree on the origin.

```json
{
  "registries": {
    "@impravin22": "https://impravin22.github.io/my-design-system/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add https://impravin22.github.io/my-design-system/r/button.json
```

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`. It runs the same typecheck, lint, tests and guard as CI, then publishes `apps/docs/out` to GitHub Pages. It only ever publishes `main`. The repository's Pages source must be set to GitHub Actions.

## Components

Button, Input, Textarea, Field (Label, Description, Error), Checkbox, Radio, Switch, Select, Combobox, Dialog, AlertDialog, Sheet, Popover, Tooltip, DropdownMenu, Tabs, Accordion, Toast, Card, and Badge.

Props tables on the docs site are generated from `*.api.ts` files that sit next to each component and are type-checked against the component props.

## License

[MIT](./LICENSE) © 2026 impravin22
