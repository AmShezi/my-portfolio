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
| `data/site.ts` | Name, role, hero copy, about paragraphs, stats, email, social links, footer note, **production URL** |
| `data/projects.ts` | The six project cards + their detail pages (`/projects/<slug>`) |
| `data/skills.ts` | The three skill-group cards |
| `data/experience.ts` | Experience section roles & highlights |

Types for all of the above are in `data/types.ts`.

### Adding real images

1. Drop screenshots into `public/images/projects/` (e.g. `castle-auction.png`).
2. Set `image: "/images/projects/castle-auction.png"` on the project in `data/projects.ts`.
3. For the portrait, set `about.portrait` in `data/site.ts` (e.g. `/images/portrait.jpg`).

Until an image is set, the design's striped placeholder is shown. `liveUrl` / `githubUrl` buttons appear automatically once filled in.

### Before deploying

Update `url` in `data/site.ts` to your real domain — it drives the sitemap, robots.txt, canonical URLs, and Open Graph tags.

## Theming

All colors are CSS variables in [`app/globals.css`](app/globals.css) (`:root` = light, `.dark` = dark), mapped to Tailwind utilities via `@theme`. Change the variables to retheme the whole site. Dark mode uses `next-themes`: system preference by default, manual toggle persisted in localStorage.

## Structure

```
app/                  routes: home, projects/[slug], 404, sitemap, robots
components/ui/        reusable primitives (pill buttons, chips, cards, toggle)
components/sections/  page sections (navbar, hero, work, skills, about, …)
data/                 all editable content (typed)
lib/                  utilities
```
