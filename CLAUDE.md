# CLAUDE.md

@AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The Zingolabs marketing/content website — a static site built with **Astro 5**, deployed to **GitHub Pages**. Zingolabs is a Zcash R&D lab; the site presents projects (e.g. `zingo`) and long-form/announcement content.

## Commands

Package manager is **pnpm** (`pnpm@10.15.0`, enforced via `packageManager`).

- `pnpm dev` — local dev server (`astro dev`)
- `pnpm build` — production build to `dist/`
- `pnpm preview` — serve the built site
- `pnpm adr:new "<title>"` — scaffold a new ADR in `docs/adr/`
- `pnpm adr:index` — regenerate `docs/adr/README.md` (the ADR index is auto-generated; never edit it by hand)

There is no test or lint script. Type checking comes from `astro build` (tsconfig extends `astro/tsconfigs/strict`).

## Deployment

Pushes to `master` trigger `.github/workflows/` which builds with `withastro/action@v3` and deploys to GitHub Pages. `site` is `https://zingolabs.github.io` with `base: "/"` (see `astro.config.mjs`).

## Architecture

- **Astro with React islands.** `.astro` files are the default for pages/layouts/components. React (`react@19`) is used only for interactive UI under `src/components/ui/` (shadcn components like `nav-menu.tsx`, `navigation-menu.tsx`, `button.tsx`). Add `client:*` directives when embedding React in `.astro`.
- **Styling: Tailwind v4** via the `@tailwindcss/vite` plugin (not a `tailwind.config.js`). Global CSS and theme tokens live in `src/styles/global.css`. Base color is `zinc`, CSS variables enabled.
- **shadcn/ui** ("new-york" style) — see `components.json`. UI primitives go in `src/components/ui/`, utilities in `src/lib/utils.ts` (`cn()` helper). Icon library is `lucide-react`.
- **Path alias:** `@/*` → `src/*` (configured in both `tsconfig.json` and `components.json`).
- **Content collections:** the `blog` collection is defined in `src/content.config.ts`, loaded via `glob` from `src/content/blog/**/*.{md,mdx}`. Frontmatter schema requires `title`, `description`, `pubDate`; optional `updatedDate`, `heroImage`. MDX is enabled.
- **Routing:** file-based under `src/pages/`. Pages are namespaced per project, e.g. `src/pages/zingo/`, with blog routes at `zingo/blog/index.astro` and `zingo/blog/[...slug].astro`. Redirects are declared in `astro.config.mjs` (`/` → `/zingo`, `/zingo/blog` → a default post).
- **Disabled pages:** files prefixed with `.hidden.` (e.g. `.hidden.404.astro`, `.hidden.about.astro`, `.hidden.using-mdx.mdx`) are not picked up by Astro routing — this is the convention used here to keep a page in the repo without publishing it.
- Site-wide constants (`SITE_TITLE`, `SITE_DESCRIPTION`) live in `src/consts.ts`. RSS feed at `src/pages/rss.xml.js`.

## Decisions (ADRs)

All high-level content/architecture decisions are recorded as ADRs in `docs/adr/` (repo-only, not published). Read `docs/adr/README.md` before changing content structure. Current state (ADR-0002 supersedes ADR-0001): **announcements are centralized on the main blog**; per-project blogs are positioned as **Changelog/News** (release notes, project-specific updates). Avoid full cross-posting between the two.
