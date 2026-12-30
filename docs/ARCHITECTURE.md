# Architecture

As found in `apps/jabdev` (commit `4869a9d`).

## Stack
pnpm workspace, Next.js 16.2.10 (App Router), React 19.2.4, Tailwind 4 (most styling is hand-written in `globals.css`), GSAP 3.15, Motion 12, Lenis 1.3, Rive 4.41, Embla 8.6, Vercel Analytics and Speed Insights.

## Rendering
- Pages are prerendered; `/work/[slug]` and lab pages are generated from data files.
- Root layout holds: smooth scroll, loader, icon sprite, header and menu, rails, falling characters, cursor bubble, contact block.
- Interaction lives in client components.

## Page changes
A document-level click handler covers internal links with the loader, then routes. Code navigation sends a `jab:navigate` event to the same loader.

## Data
`src/data/*.ts` (projects, case studies, labs, site navigation and filters, greetings) → pages. No database or CMS for public content.

## Responsive strategy
Under 860px or on touch: no Rive, no pinned scene, no fixed falling characters; still images and smaller media instead.
