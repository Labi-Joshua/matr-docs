# Matr Studio Design System: docs and landing page

The documentation site and marketing landing page for the **Matr Studio Design System**: a calm, tokenised system of foundations, components, patterns and templates, designed in Figma and documented here with live, working examples in light and dark mode.

- **Landing page** (`/`): hero, product tour, feature sections, FAQ and footer.
- **Docs** (`/docs/...`): 65 pages across Getting Started, Foundations, Components, Patterns and Templates, with a sidebar, "On this page" list, `⌘K` search, and a **Source** panel on component pages that shows the real code behind each live example.

Built with React 19, TypeScript and Vite. No UI or chart libraries: components, charts and the router are written in the repo.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with [Oxlint](https://oxc.rs) |

Append `?theme=light` or `?theme=dark` to any URL to force a theme. Without it, the site follows the visitor's system setting, and the footer switch (landing) or header toggle (docs) remembers their choice.

## Project structure

```
src/
  Landing.tsx, App.tsx     Landing page composition and the path-based router entry
  router.ts                Tiny History-API router (no dependency)
  theme.ts                 Theme store (light/dark), useTheme() hook
  styles/tokens.css        Design tokens as CSS variables (dark default, light override)
  sections/                Landing page sections
  components/              Shared UI used by the landing page (Button, Link, Reveal, ...)
  hooks/                   Small hooks (useInView, ...)
  docs/
    DocsApp.tsx            Docs entry: resolves a URL to a page and renders it in the shell
    nav.ts, paths.ts       Sidebar tree and the single source of truth for docs URLs
    components/            Docs shell (header, sidebar, search) and the live example components
    pages/                 One file per docs page, grouped by section
    sources.ts             Lazy loader that powers the "Source" panels
```

## Docs conventions

- **URLs**: `/docs/<section>/<page-slug>`, defined in `src/docs/paths.ts` and used by both the docs and the landing page links.
- **Adding a page**: add it to the sidebar in `src/docs/nav.ts`, create the page and its `*.toc.ts` under `src/docs/pages/<section>/`, and register it in `DocsApp.tsx`. The "On this page" ids must match the page's `h2` ids.
- **Examples**: every live example is a real `*Example.tsx` file. The page renders it for the preview and imports the same file with `?raw` as the code sample, so the code shown cannot drift from what is rendered.
- **Source panels**: `<DocSource files={[{ name, path }]} />` shows real repo files (paths relative to `src/`), loaded only when a tab is opened.
- **Theming**: components use only the CSS variables in `src/styles/tokens.css`, so they work in light and dark. Any element with a `data-theme` attribute is themed independently, which the Theme and Brand pages use for side-by-side comparisons.
- **Motion**: animation is off for visitors who prefer reduced motion.

## Design source

The designs live in Figma. Where Figma had no design (for example light-mode docs frames) the light theme is derived from the theme variables.

## Contributing

Issues and pull requests are welcome. Before opening a pull request, run:

```bash
npm run lint && npm run build
```

## License and trademarks

The code in this repository is released under the [MIT License](./LICENSE).

The **Matr Studio** name, wordmark, logos, brand artwork and the illustrations and photography in `src/assets` are not covered by that licence. They remain the property of their owners, and you may not use them to suggest an affiliation with or endorsement by Matr Studio. If you fork this project, replace them with your own.
