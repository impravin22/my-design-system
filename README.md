# My Design System

A public design system monorepo: three-layer W3C design tokens, accessible React components, a shadcn-compatible registry, and a documentation site.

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

Built-in themes are Light, Dark, and High contrast. Blend N Bubbles is a brand plugin: a semantic token file registered in `packages/tokens/src/brands/index.ts`. It carries the palette of the brand's 2026 identity and the typeface, label weight and corner radii of its public site. `pnpm test` checks the palette and its WCAG AA contrast. The built-in themes use Hanken Grotesk and this one uses Open Sans. Load both yourself and expose them as `--font-hanken-grotesk` and `--font-open-sans` on the element that has `data-theme`, as `apps/docs/app/layout.tsx` does. Set `data-theme` on the document element only: a built-in theme nested inside a brand theme would keep the brand's type and radii. Components never mention the brand. They read component tokens, which alias semantic tokens, which alias the palette.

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

`pnpm build` compiles tokens, writes the registry, and exports the docs site as static files to `apps/docs/out`. `pnpm check` confirms the token output still matches the source. `pnpm test` runs Vitest and axe.

## Registry

`REGISTRY_URL` or `NEXT_PUBLIC_SITE_URL` sets the public site URL written into registry JSON, `llms.txt` and the docs. If both are set they must match. The default is `https://impravin22.github.io/my-design-system`. The URL must be public https, with no query, fragment or credentials (`packages/registry/src/site-url.ts`), so a loopback host fails the build. CI fails if `localhost` or `127.0.0.1` appears in the built registry, `llms.txt` or the export, or if they disagree on the origin.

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

The docs app is a static export. Pushes to `main` run `.github/workflows/pages.yml`, which runs the same typecheck, lint, tests and guard as CI, builds the workspace, registry, and `apps/docs/out`, then deploys that directory to [https://impravin22.github.io/my-design-system/](https://impravin22.github.io/my-design-system/). It only ever publishes `main`. In the repository settings, set Pages → Build and deployment → Source to GitHub Actions.

## Components

Fifty-one components, each with a live preview and a props table on the docs site:

- **Forms:** Button, Input, Textarea, Field (Label, Description, Error), Checkbox, Radio, Switch, Select, Combobox, Slider, SegmentedControl, DatePicker (with Calendar), and Tag.
- **Overlays:** Dialog, AlertDialog, Sheet, Popover, Tooltip, DropdownMenu, and Toast.
- **Navigation:** Tabs, Accordion, Link, Breadcrumb, Pagination, and SideNavigation.
- **Content:** Card, Badge, Alert, Table, List, Avatar, Separator, and EmptyState.
- **Waiting:** Spinner, Skeleton, and Progress.
- **Page sections:** SiteHeader, Hero, AnchorLinks, FeatureList, ProductCard, ArticleCard, ImageFrame, Carousel, Bento, Quote, CallToAction, SiteFooter, SearchBar, and LanguageSwitcher.

The [shop page](https://impravin22.github.io/my-design-system/templates/) and [support page](https://impravin22.github.io/my-design-system/templates/support/) templates put the sections together. Its words, prices and photographs are from the Blend N Bubbles shop, used with its permission.

Numbers and dates are written in `en-GB` unless a component is given a `locale`, so a page rendered on a server reads the same in the browser.

Props tables on the docs site are generated from `*.api.ts` files that sit next to each component and are type-checked against the component props.

## License

[MIT](./LICENSE) © 2026 impravin22
