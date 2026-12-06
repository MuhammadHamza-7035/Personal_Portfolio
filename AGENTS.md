# AGENTS.md

Personal portfolio for an AI/ML engineer (Muhammad Hamza). Deployed on Vercel.
Read this file fully before making any change.

## Stack (do not change without asking)

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS **v3.4.17** (pinned; do NOT upgrade to v4, the config file and `@tailwind` directives depend on v3)
- react-router-dom v6
- `motion` (import from `"motion/react"`)
- lucide-react (it has no brand icons; use `src/components/icons/BrandIcons.tsx`)
- Fonts: Geist and Geist Mono via fontsource
- No other dependencies. Ask before adding any.

## Commands

- `npm run dev` : dev server (http://localhost:5173)
- `npm run build` : type-check + production build. MUST pass with zero errors before every commit.
- `npm run preview` : serve the production build locally

## Project structure

- `src/pages/` : `Professional.tsx` (/), `Personal.tsx` (/personal), `Contact.tsx` (/contact)
- `src/components/sections/` : Hero, StatsRow, Education, Experience, Skills, Certifications, Projects
- `src/components/` : shared UI (GlassCard, Pill, Button, IconButton, Reveal, SectionHeading, Navbar, InfoCard, ContactForm, CountUp) and feature components (ProfileCard, FlipName, GridBackground, DepthCarousel, DiagonalGallery, CircularGallery, PlanList, LanguageRow, BookCard) plus `ShapeGrid.tsx` / `ShapeGrid.css` (the animated page background)
- `src/data/content.ts` : ALL site content and types
- `src/lib/motion.ts` : shared easing, durations, variants
- `src/lib/utils.ts` : helpers
- `public/` : profile image, CV PDF, `media/`, `photography/`, `projects/` images
- `vercel.json` : SPA rewrite so /personal and /contact survive refresh. Never delete.

Possibly unused, status "verify before deleting" (confirm with a project-wide search and ask first): `PhotoTile.tsx`, `MediaCard.tsx`. Only `components/icons/BrandIcons.tsx` exists.

## Content rules

- All copy and data live in `src/data/content.ts`. Components contain no hardcoded copy except fixed UI labels.
- Placeholders are visibly bracketed, like `[Company Name]`. NEVER invent real employers, certificates, links, or personal facts.
- Do not rename or remove existing fields in `content.ts`; only add fields. When editing it, return snippets, not the whole file.

## Design system

- Deep dark only. Background `#0a0a0a`.
- Accent: neon red `#ff1f3d`. Use ONLY for active states, highlights, stat numbers, small uppercase labels, icon hovers, and glows. Never for large fills or body text.
- Surfaces: glass dark-grey cards (translucent fill, backdrop blur, 1px border at ~8-10% white, faint inner highlight). Pill-shaped tags. One consistent radius and spacing scale.
- Type: Geist for text, Geist Mono for small labels. Massive headlines with tight tracking and fluid `clamp()` sizing.
- Responsive from 360px to 1920px. No horizontal scroll. No parent `overflow-hidden` that clips scaled or rotated children.
- Layout stays on a consistent grid. Generous whitespace. Restrained use of red. No emoji, no template-looking gradients.

## Motion rules

- Animate ONLY `transform`, `opacity`, and sparing `filter: blur`. Never animate width, height, top, left, margin, or padding.
- Custom easing, never default `ease` or `linear` (exception: continuous rotation loops). Use `cubic-bezier(0.23, 1, 0.32, 1)` for entrances and `cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement.
- Micro-interactions 150-250ms. Page and section transitions under 400ms.
- Press feedback `scale(0.97)`. Hover effects only inside `@media (hover: hover)`. Never animate in from `scale(0)`; start from ~0.95 with opacity.
- Scroll reveals: staggered, once only, 8-16px travel.
- MUST honor `prefers-reduced-motion`: remove movement, keep short opacity fades.
- Pause continuous or background animations when the tab is hidden. Use `will-change` sparingly.

## Accessibility

- Semantic HTML, one `h1` per page, heading order intact.
- Visible `:focus-visible` red ring on every interactive element.
- AA contrast (check muted grey text and red on dark).
- Alt text on meaningful images, labels on every form field, `aria-current` on the active nav link.
- Everything keyboard operable, including all carousels and galleries.

## Performance

- Images: WebP where possible, sized to display size, under ~300KB, explicit `width`/`height`, `loading="lazy"` (except the above-the-fold hero image).
- Lazy-load route pages with `React.lazy` and `Suspense`, keeping the page transition intact.
- No new heavy dependencies. Check bundle size before and after any dependency or large-component change.

## Skills (in `.agents/skills/`)

Apply the right skill for the job. Do not mix conflicting skills in one pass:

- Visual design, spacing, hierarchy, layout: `design-taste-frontend`
- Motion and interaction rules: `emil-design-eng`
- Audit existing animations: `review-animations`
- Fix animation problems: `improve-animations`
- React and bundle performance: `vercel-react-best-practices` (skip Next.js/server-only rules; this is a Vite SPA)
- Accessibility, UI and UX audit: `web-design-guidelines`
- Bugs and unexpected behavior: `systematic-debugging`

## Working rules

- Only make changes directly requested. Do not add pages, features, abstractions, or files beyond what was asked.
- Work only in `src/`, `public/`, and root config files that the task needs. Never touch `.env*`, and never hand-edit lockfiles.
- Prefer reusing existing components over creating new ones. No duplicated markup.
- Strict TypeScript. No `any`. No unused imports or variables (the build fails on them).
- Make small, separate commits with clear messages. Work directly on `main` (no feature branches). Commit locally after each verified step.
- Never push to `origin` unless asked: pushes to `main` deploy to production.
- Report progress with real evidence (build output, bundle sizes). Do not claim something works without running it.

## Stop and ask before

- Deleting any file
- Adding or upgrading any dependency (especially Tailwind, React, or motion)
- Changing the visual design direction or the stack
- Touching `vercel.json` or deployment settings
- Anything that needs content only the owner can provide
- Stopping condition: if the same error persists after 3 fix attempts, stop and report what was tried.

## Deployment

- Hosted on Vercel from the `main` branch. Every push to `main` redeploys.
- Build: `npm run build`, output: `dist`, preset: Vite.
- Before merging to `main`, confirm `npm run build` passes and all three routes load and survive a refresh.

## Code knowledge graph (graphify)

- A knowledge graph of this project is in `graphify-out/`: `GRAPH_REPORT.md` (overview), `graph.json` (full graph), `graph.html` (visual).
- Before answering architecture questions or searching for where something lives, read `graphify-out/GRAPH_REPORT.md` first. Prefer a scoped `graphify query "<question>"` over grepping or reading many files.
- Use the graph to find which components and data fields a change affects before editing (for example, which pages use `GlassCard` or a field in `content.ts`).
- Never edit anything in `graphify-out/` by hand.
- If the graph looks out of date after large changes, rebuild it with `/graphify .`. It only reprocesses changed files.
- The graph is a guide, not the source of truth. Confirm details by reading the actual file before editing it.
