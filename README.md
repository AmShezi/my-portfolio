# Shezy — Developer Portfolio

Personal portfolio built with **Next.js 16** (App Router), **TypeScript** (strict), and **Tailwind CSS v4**. Fully static (SSG), deployable to Vercel as-is.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages prerendered)
```

## Editing content (no component changes needed)

All copy and data live in [`data/`](data):

| File | What it controls |
| --- | --- |
| `data/site.ts` | Name, hero copy & stats, stack strip, section headings, about, contact, social links, footer note, **production URL** |
| `data/projects.ts` | Project detail pages (`/projects/<slug>`) and, via each project's `card`, the home-page bento |
| `data/experience.ts` | Experience timeline (summary + place) and full role highlights |
| `data/impact.ts` | "Impact at a glance" cards |
| `data/skills.ts` | Skill groups (not currently shown on the home page) |

Types for all of the above are in `data/types.ts`.

### Adding real images

1. Drop 16:9 screenshots into `public/projects/<slug>.jpg`.
2. Set `image: "/projects/<slug>.jpg"` on the project in `data/projects.ts`.
3. For the portrait, add a 4:5 photo at `public/me.jpg` — it shows automatically.

Until an image is set, a placeholder is shown. `liveUrl` / `githubUrl` buttons appear automatically once filled in.

### Before deploying

Update `url` in `data/site.ts` to your real domain — it drives the sitemap, robots.txt, canonical URLs, and Open Graph tags.

## Theming

All design tokens (colors, radii, container width, the 861px `desk:` breakpoint) live in the `@theme` block of [`app/globals.css`](app/globals.css) and become Tailwind utilities (`bg-card`, `text-muted`, `rounded-card`, …). Fonts are Geist and Geist Mono via `next/font`. The site is dark-only: `next-themes` forces the `dark` class, and the theme toggle component is kept in `components/ui/theme-toggle.tsx` but not rendered.

## Structure

```
app/                  routes: home, projects/[slug], 404, sitemap, robots
components/ui/        reusable primitives (pill buttons, chips, project cards, toggle)
components/sections/  page sections (navbar, hero, stack strip, projects bento, experience, about, contact, footer)
components/motion/    the scroll fade-in (RevealScope)
data/                 all editable content (typed)
lib/                  utilities
```
