# Portfolio redesign: progress notes

Handover notes for continuing work on this site. Last updated 13 Nov 2026.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, framer-motion, lenis (smooth scroll), lucide-react.

Run it with `npm install` then `npm run dev`. Check changes with `npx tsc --noEmit`, `npx eslint .` and `npm run build`.

## Rules agreed so far

- Keep the colour theme: blush `#fa9cc6`, cream `#fff1f7`, ink `#151515`, wine `#89023e`, rose `#ea638c` (tokens live in `src/app/globals.css`).
- Never use placeholder or made-up images for projects. Only add a project when there is a real screenshot of it running.
- If a project from `D:\Antigravity` does not run easily, skip it.
- Biza work is confidential. The site only shows the company name, a generic role summary and the tech stack. No internal project names, client names or details. Only dependency manifests in `D:\Biza` were ever looked at, never source code or documents.

## Where things live

- `src/data/site.ts` is the single source of truth: profile, experience, skills, marquee stack, services and projects. Most content edits happen here.
- `src/app/page.tsx` is the home page: Hero, Marquee, ProjectsList, Services, About.
- `src/app/profile/page.tsx` is the profile page: intro, experience timeline, skills, project grid.
- `src/app/projects/[slug]/page.tsx` is the project detail page, generated from the `projects` array.
- `src/components/` holds everything else.

## What was done

### v1: redesign
New layout and typography (Fraunces, Instrument Sans, JetBrains Mono), page transitions, SEO files (sitemap, robots, Open Graph image, JSON-LD), static project pages.

### v2: animation pass
Preloader curtain, custom cursor, magnetic buttons, split-text headings, scroll-driven word reveal, draggable skill pills, crossing marquee ribbons, sticky stacking project cards, ink-flood service rows, outlined footer wordmark, copy-email button, command palette (Ctrl/Cmd+K).

### v3: Biza experience
- `experience` array in `site.ts` with the current Biza role.
- `Timeline.tsx`: scroll-linked experience and education rail on the profile page.
- `StatusTicker.tsx`: scrolling status bar in the header, collapses on scroll.
- `ParticleField.tsx`: cursor-repelling dot grid behind the hero.
- Skills expanded (NestJS, PostgreSQL, Prisma, Redis, Docker, AWS S3 and others) and a "Backend systems" service row added.
- About section mentions the current job.

### v4: projects and fun
- Removed the InternShip project and deleted its placeholder image `projectPanel2.jpg`.
- Added "The House Always Wins" (slug `poker`), the poker roguelike from `D:\Antigravity\poker\game`. Screenshots are real, taken from the game running locally: `public/images/projects/poker/gameplay.png` (used on the card) and `title.png` (not used yet).
- `EasterEgg.tsx`: Konami code (up up down down left right left right B A) rains card suits and shows a toast.

### v5: The Snap Room
- Added "The Snap Room" (slug `snap-room`), the browser photo booth from `D:\Antigravity\photo`, as the first project. Live demo https://sporbooth.vercel.app, source https://github.com/Joshnomnom/photobooth.
- Screenshot `public/images/projects/snaproom/booth.png` is real, taken from the live site with headless Chrome (1440×900).

## Current projects on the site

1. The Snap Room (web app)
2. Beluga (mobile app)
3. The House Always Wins (browser game)
4. Local Eatery Menu (web app)
5. Basic POS System (web app)

## Other projects in D:\Antigravity that were looked at

Not added yet, with the reason:

- `pirate-harbor`: good candidate (Phaser + Express, no database), but it has over 1,100 sprite files, which was too many to copy for a test run. Running it on this PC and taking a screenshot by hand would be the easy way to add it.
- `GachaFarm`: built on Cloudflare Workers tooling, not tried.
- `pokemon`: needs two servers plus the external PokéAPI, not tried.
- `skullheart`, `IllTryMyBest`: need Docker and a database.
- `myCoolStuff`: needs Firebase keys.
- `ShoesShop`: React Native, no web screenshot possible.
- `jakkapat.github.io`, `Flutter/myapp01`: starter templates.

## Ideas for next time

- Add `pirate-harbor` once there is a gameplay screenshot.
- The poker project has no `demo` or `github` link. Add them in `site.ts` if it gets deployed or published.
- Use `poker/title.png` as a second image on the project page (the `Project` type currently supports one image).
- Skill ratings in `site.ts` for the Biza stack were estimated. Adjust them to what feels right.
