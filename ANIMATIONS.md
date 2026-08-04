# Add these animations to my existing portfolio

Paste this whole file to Claude Code inside your portfolio repo, along with the two files in this folder (`useReveal.ts`, `motion-primitives.tsx`).

---

## Prompt to give Claude Code

> I have an existing Next.js + React portfolio. Add the scroll/motion system described in `ANIMATIONS.md` to it. Use the drop-in files `useReveal.ts` and `motion-primitives.tsx` (copy them into my project, adapting import paths and styling to match my codebase — I use Tailwind). Apply the animations to my existing sections exactly as the spec describes. Do not redesign my layout, colors, or copy — only add motion. Respect `prefers-reduced-motion`.

---

## The motion system (6 pieces)

### 1. Hero entrance — staggered blur-in
On mount only (no scroll trigger). Elements animate in sequence:

| Element | Animation | Duration | Delay |
|---|---|---|---|
| Eyebrow / role line | fade + rise 28px | 0.7s | 0.05s |
| Headline line 1 | fade + rise 34px + `blur(12px)` → `blur(0)` | 0.95s | 0.15s |
| Headline line 2 | same as line 1 | 0.95s | 0.30s |
| Subheadline paragraph | fade + rise 28px | 0.8s | 0.45s |
| Button row | fade + rise 28px | 0.8s | 0.58s |

Easing for everything: `cubic-bezier(0.16, 1, 0.3, 1)` (Apple-style ease-out). Fill mode `both` so elements start hidden.

Keyframes:
```css
@keyframes heroUp   { from { opacity:0; transform:translateY(28px) }                     to { opacity:1; transform:translateY(0) } }
@keyframes heroBlurIn { from { opacity:0; transform:translateY(34px); filter:blur(12px) } to { opacity:1; transform:translateY(0); filter:blur(0) } }
```

### 2. Hero parallax on scroll
The hero container drifts down at **0.16×** scroll speed and fades out over the first 620px:
```js
const y = Math.min(window.scrollY, 700) * 0.16;
hero.style.transform = `translate3d(0, ${y}px, 0)`;
hero.style.opacity   = String(Math.max(0, 1 - window.scrollY / 620));
```
Use a passive scroll listener. Set `will-change: transform` on the hero.

### 3. Scroll reveal (IntersectionObserver)
Every section heading, paragraph, and card reveals once when it scrolls into view.

- Initial state: `opacity: 0`, `transform: translate3d(0, 26px, 0)`
- Revealed state: `opacity: 1`, `transform: translate3d(0,0,0)`
- Transition: `opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1)`
- Observer: `threshold: 0.15`, `rootMargin: '0px 0px -8% 0px'`, **unobserve after first reveal** (never re-animate on scroll back)
- Set the hidden state in JS (not CSS), so content stays visible if JS fails.

Variants:
- **`from="left"`** — starts at `translate3d(-28px,0,0)` instead. Use on the About portrait / any side-entering image.
- **`delay`** — sequential delay in ms within a section. Heading `0`, subhead `70–80`, body `140`, stats row `200`, CTA `150`, socials `210`.
- **`stagger`** — for siblings in a grid (project cards, skill cards): auto-assign `index * 90ms` so cards cascade left-to-right.

### 4. Card hover — 3D tilt
On each project card, track the cursor and tilt slightly toward it:
```js
const r  = card.getBoundingClientRect();
const rx = ((e.clientY - r.top)  / r.height - 0.5) * -4;  // max ±4deg
const ry = ((e.clientX - r.left) / r.width  - 0.5) *  4;
card.style.transform = `perspective(900px) translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
```
On `mouseleave`, reset to `translate3d(0,0,0)`. Card transition: `transform 0.45s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s ease`. Skill cards and the email CTA get the simpler version — just `translateY(-4px)` / `translateY(-3px)` on hover.

### 5. Stat count-up
Numbers animate 0 → target when 60% visible, once:
- Duration 1100ms, easing `1 - (1-p)³` (ease-out cubic)
- Keep the suffix separate from the number (`5` + `+`, `3` + `M+`) so it doesn't animate
- Add `font-variant-numeric: tabular-nums` so the width doesn't jitter
- The final value must be the value rendered in JSX — the animation only overwrites it temporarily, so a re-render lands on the correct number

### 6. Scroll progress bar
2px bar pinned to the bottom edge of the sticky nav, in the accent color, width = scroll percentage:
```js
const max = document.documentElement.scrollHeight - window.innerHeight;
bar.style.width = `${Math.min(1, window.scrollY / max) * 100}%`;
```
Same passive scroll handler as the parallax — one listener for both.

---

## Accessibility (required)
Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` once on mount. If true: skip reveal setup, parallax, tilt, and count-up entirely (content renders in its final state). Also add the CSS guard:
```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto }
  *    { animation: none !important; transition-duration: 0.01ms !important }
}
```

## Also
- `html { scroll-behavior: smooth }` for anchor nav.
- All transforms use `translate3d` / `perspective` for GPU compositing.
- Set `will-change: opacity, transform` before an element animates and reset to `auto` ~800ms after, so long pages don't hold hundreds of composited layers.

## Files in this folder
- `useReveal.ts` — the reveal + count-up + parallax + progress hook
- `motion-primitives.tsx` — `<Reveal>`, `<TiltCard>`, `<CountUp>`, `<ScrollProgress>` components
- `Portfolio.dc.html` (parent folder) — the working reference implementation; open it in a browser to see the target behavior
