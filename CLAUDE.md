# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal single-page portfolio for Germán Ruiz (mechatronics engineer — robotics, computer vision, industrial IoT), built with Astro, deployed as a static site to GitHub Pages via `.github/workflows/astro.yml` on every push to `main`. Visual language is "Channel" (Nintendo 3DS × dev aesthetic): near-white flat background, a multicolor accent palette per section, rounded-but-not-pill corners, and monospace type for technical labels.

## Commands

```sh
npm run dev       # start local dev server at localhost:4321
npm run build     # type-check (astro check) + build to ./dist/
npm run preview   # preview the production build locally
npm run astro ...  # run any Astro CLI command, e.g. `npm run astro check`
```

There is no test suite or linter configured. `npm run astro check` is the closest thing to CI verification available locally (it runs the same type-checking the build performs).

## Architecture

The entire site is one page (`src/pages/index.astro`) composed of section components rendered in order: `Nav`, `Hero`, `About`, `Skills`, `Timeline` (Experiencia), `Timeline` (Educación), `Projects`, `Contact`, `Footer`, plus the `ProjectDetail` overlay appended at the end of the document.

- **`src/content/projects/*.md`**: the single source of truth for project content — one markdown file per project, defined as an Astro content collection (`projects`) in `src/content.config.ts` with a Zod schema (`featured`, `order`, `title`, `kicker`, `short`, `tags`, `links` in frontmatter; the lead paragraph and `## `-headed sections in the body). Components load it via `getCollection("projects")` sorted by `data.order` — the explicit `order` field (mirrored in the `NN-slug.md` filenames) defines carousel order and keeps the index-based `#proyecto-N` deep links stable. `Projects.astro` renders the `featured` ones into a carousel and the rest into a "más proyectos" list, both at build time. `ProjectDetail.astro` renders one hidden `.detail-panel` per project (body markdown via `render()`/`<Content />` into `.detail-prose`, styled in `theme.css`) so detail content is present in the DOM/SEO-indexable without JS; a client script only toggles which panel is visible.
- **`Timeline.astro`** is a generic component (`items` prop) reused for both the Experiencia and Educación sections — it owns its own `<section id=... >` wrapper so callers just pass `id`/`idx`/`heading`/`items`. Color alternation on `.place` comes from `theme.css` selectors scoped to `#experiencia`/`#educacion`, not from component props.
- **Project detail overlay** (`ProjectDetail.astro` + `src/scripts/detail-view.ts`): full-screen overlay opened by clicking any `[data-i]` element (project cards or list rows). Deep-linkable via `#proyecto-N` hash, uses `history.pushState`/`popstate`, closes on the back button, `Escape`, or browser back. Note: like the original prototype, the hash-open logic only runs once at initial script load — navigating to a `#proyecto-N` hash while already on the page (same-document navigation) does not reopen it; only a fresh page load with that hash does.
- **Client interactivity** lives in `src/scripts/*.ts` (`typewriter.ts`, `carousel.ts`, `detail-view.ts`, `scroll-reveal.ts`), imported from a `<script>` tag inside the component that needs it. Astro does not hydrate by default — these are plain ESM modules bundled by Vite, no framework involved. Nav's mobile-menu toggle and scroll-spy `IntersectionObserver` live inline in `Nav.astro`'s own `<script>` since they're page-wide but small.
- **`src/styles/theme.css`**: all design tokens (OKLCH colors, spacing, radii, shadows, fonts) as CSS custom properties in `:root`, plus every component's base styles. Imported globally from `BaseLayout.astro`. `data-theme="channel"` stays on `<html>` because component rules are scoped under `[data-theme="channel"] ...` — there is only one theme, no switcher, no `localStorage`.
- **Layout**: `BaseLayout.astro` is the only layout — `<head>` (self-hosted fonts via `@fontsource-variable` packages — Baloo 2, Nunito, JetBrains Mono — imported in frontmatter with `?url` preloads for the latin woff2 files, + `theme.css` import) and a bare `<slot />`. No per-post layout exists since there's no blog.
- **Site metadata** (`SITE_TITLE`, `SITE_DESCRIPTION`) is centralized in `src/consts.ts`. `BaseHead.astro` handles canonical URL, OG/Twitter meta, and falls back to `src/assets/about_me.webp` as the default OG image.
- **`astro.config.mjs`** has `site: "https://example.com"` as a placeholder — the GitHub Actions workflow overrides `--site`/`--base` at build time via `actions/configure-pages`, so this doesn't need to match the real deployed URL for CI builds. Only the `sitemap()` integration is configured; there's no MDX, icon, or Tailwind integration (all icons are inline SVG copied from the design handoff; there is no Tailwind usage anywhere in the codebase).

## Pending content

- `src/content/projects/` holds only `01-adir.md` — the other 10 projects from the design handoff were fictional and were deleted (July 2026). The user is writing real project entries (kiconex/INTARCON work, TFM 5G+ROS, UMA Garage); new content must come from the user, never invented.
- The carousel arrows/dots in `Projects.astro` only render with 2+ featured projects.
- There is deliberately no "Descargar CV" button (removed from `Nav.astro`) — the user chose not to publish a CV.
- The user's GitHub is `gruizmudarra` (old username `grob0` still 301-redirects; don't use it in links).

## Design handoff history

`design_handoff_portfolio/` contains the original design handoff (`README.md` + a vanilla HTML/CSS/JS prototype in `reference/`) for the "Channel" single-page redesign that this codebase now implements. It's kept as historical reference for the rationale behind component boundaries and CSS decisions; the live implementation in `src/` is the source of truth going forward. The site no longer has a blog — it was removed when this redesign was integrated.
