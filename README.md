# My Design System

A public design system monorepo: three-layer W3C design tokens, twenty accessible React components, a shadcn-compatible registry, and a documentation site.

Repository: [github.com/impravin22/my-design-system](https://github.com/impravin22/my-design-system)

Documentation and registry: [impravin22.github.io/my-design-system](https://impravin22.github.io/my-design-system/)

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

Built-in themes are Light, Dark, and High contrast. Blend n Bubbles is a brand plugin: a semantic token file registered in `packages/tokens/src/brands/index.ts`. Components never mention the brand. They read component tokens, which alias semantic tokens, which alias the palette.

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

`pnpm build` compiles tokens, writes the registry, and builds the docs site. `pnpm check` confirms the token output still matches the source. `pnpm test` runs Vitest and axe.

## Registry

`REGISTRY_URL` (and `NEXT_PUBLIC_SITE_URL`) set the public site URL written into registry JSON and `llms.txt`. Both default to `https://impravin22.github.io/my-design-system`. Override either one to point a build at a different host. A loopback host is rejected at build time, and CI fails if `localhost` or `127.0.0.1` appears in the built registry or `llms.txt`.

`NEXT_PUBLIC_BASE_PATH` sets the Next.js `basePath` and `assetPrefix`. An empty value serves local dev at `/`. The GitHub Pages workflow sets `/my-design-system`.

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

## GitHub Pages

The docs app is a static export. Pushes to `main` run `.github/workflows/pages.yml`, which builds the workspace, registry, and `apps/docs/out`, then deploys that directory to [https://impravin22.github.io/my-design-system/](https://impravin22.github.io/my-design-system/). In the repository settings, set Pages → Build and deployment → Source to GitHub Actions.

## Components

Button, Input, Textarea, Field (Label, Description, Error), Checkbox, Radio, Switch, Select, Combobox, Dialog, AlertDialog, Sheet, Popover, Tooltip, DropdownMenu, Tabs, Accordion, Toast, Card, and Badge.

Props tables on the docs site are generated from `*.api.ts` files that sit next to each component and are type-checked against the component props.

## License

[MIT](./LICENSE) © 2026 impravin22
