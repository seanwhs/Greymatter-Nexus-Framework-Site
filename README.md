# Greymatter Nexus: the website

An educational site that explains the **why, what, how and when** of the
Greymatter Nexus Framework, a governed AI execution architecture where *AI proposes, policy
classifies, authorized humans approve, a constrained executor acts, and a ledger records.*

Built with **React 19**, **Tailwind CSS v4** and **shadcn/ui** on Vite. The page is composed from
shadcn components (Accordion, Alert, Badge, Button, Card, HoverCard, Progress, Sheet, Switch,
Table, Tabs, Toggle, ToggleGroup, Tooltip and others) and has no hand-built UI components. All copy
lives in `src/content.ts`.

The hero includes a working risk classifier that implements the R0 to R5 precedence rules from
spec NXS-003 (`src/lib/nexus.ts`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the production build
```

Requires Node 20.19+ (Node 22 recommended).

## Publish on GitHub Pages

1. Create a new GitHub repository (any name) and push this project to its `main` branch:

   ```bash
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose
   **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. When it finishes,
   the site is live at `https://<you>.github.io/<repo>/`.

The workflow sets the Vite `base` path from the repository name automatically, so the site works
under `/<repo>/`. A repository named `<you>.github.io` is served from the root.

### Link the "Spec" and "Tutorial" buttons

The site links to two repositories. By default the workflow assumes they live under the same owner
as this one, named `Greymatter-Nexus-Framework` and `Greymatter-Nexus-Framework-Tutorial`. If your
repositories are elsewhere, edit the `links` object at the top of `src/content.ts`.

## Adding or updating shadcn components

`components.json` is configured, so the usual CLI works:

```bash
npx shadcn@latest add <component>
```

Components currently in `src/components/ui/` were copied from the `new-york-v4` registry source in
the shadcn-ui repository, with imports rewritten to this project's `@/` aliases.

## Project layout

```text
src/App.tsx              Page composed from shadcn components
src/content.ts           All site copy and data
src/lib/nexus.ts         Risk-tier classifier used by the hero demo
src/components/ui/       shadcn components
src/index.css            Theme tokens (palette, risk-tier scale, fonts)
.github/workflows/       GitHub Pages deployment
```

Fonts (Schibsted Grotesk, Source Serif 4, JetBrains Mono) are bundled via Fontsource, so the site
makes no third-party requests. Press **D** to toggle dark mode.

## Accuracy

Content is drawn from the Greymatter Nexus Framework specification **v1.0.0-draft.1** and the
Implementation Learning Series **v1.1.0**. The signals in the "When" section about when to adopt
or wait are this site's reading of the framework, and the page says so. When the specification
changes, update `src/content.ts`.
