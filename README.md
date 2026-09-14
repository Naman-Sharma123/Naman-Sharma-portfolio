# Naman Sharma — Portfolio

A premium, editorial personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build (fully static)
npm run start   # serve the production build
npm run lint    # eslint
```

## Before you ship this

A few things are intentionally left as placeholders — fill these in:

1. **Email** — replace `YOUR_EMAIL_HERE` in `data/site.ts` with your real email address.
2. **Resume** — replace `public/resume.pdf` with your actual resume (keep the same filename, or update `resumeHref` in `data/site.ts`).
3. **Project screenshots** — the case study pages and project cards currently show a `[ PROJECT SCREENSHOT ]` placeholder (`components/ScreenshotPlaceholder.tsx`). Once you have real screenshots, drop them in `public/images/` and swap the `<ScreenshotPlaceholder />` components in `components/ProjectCard.tsx` and `app/work/[slug]/page.tsx` for `next/image`.
4. **Project 3** — `data/projects.ts` has a clearly-marked placeholder third project. Replace it with your next case study when it's ready.
5. **Canonical domain** — `app/layout.tsx`, `app/sitemap.ts`, and `app/robots.ts` use a placeholder `siteUrl` (`https://namansharma.dev`). Update it to your real deployed domain.
6. **GitHub repos** — `data/repos.ts` was populated from a live pull of `api.github.com/users/Naman-Sharma123/repos`. Re-run that query occasionally (or wire it up as a server-side fetch in `components/GitHubSection.tsx`) to keep it current.

## Project structure

```
app/
  page.tsx                 Home page (composes all sections)
  layout.tsx                Root layout, fonts, metadata
  work/page.tsx              All-projects listing
  work/[slug]/page.tsx        Case study page
  sitemap.ts, robots.ts, opengraph-image.tsx, not-found.tsx

components/                One component per section, all reusable
data/                       All content lives here — edit freely
lib/                        Small utilities and shared Framer Motion variants
public/                     Static assets, resume.pdf
```

## Notes

- Fonts are self-hosted via `@fontsource` (Inter + Space Grotesk) rather than fetched from Google Fonts at build time, so builds work fully offline and on any host.
- Everything renders as static HTML (`npm run build` produces static output for every route) — this deploys cleanly to Vercel with zero configuration.
- Respects `prefers-reduced-motion`.
