# Amber Srivastava — Portfolio

A black-theme, motion-heavy portfolio built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, featuring an interactive Spline 3D robot hero, a Three.js aurora shader background, a project carousel, and seven full case-study pages.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
npm run lint       # typecheck only
```

Requires Node 20+.

---

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On Vercel: **New Project → import the repo**. Framework preset is detected as Vite.
3. Build command `npm run build`, output directory `dist`. No env vars needed.
4. `vercel.json` is already included so client-side routes like `/projects/customer-impact-app` don't 404 on refresh.

Or from the CLI:

```bash
npm i -g vercel
vercel --prod
```

---

## Where to edit content

All copy lives in three typed data files — no JSX editing needed.

| File | What's in it |
| --- | --- |
| `src/data/profile.ts` | Name, role, headline, tagline, contact links, Spline scene URL, About copy, stats, skill groups, tech marquee |
| `src/data/experience.ts` | TCI role, bullets, stack chips, education |
| `src/data/projects.ts` | All seven case studies: overview, metrics, responsibilities, features, problem→solution stories, impact, stack |

### Adding a project

Append an object to the `projects` array in `src/data/projects.ts`. Everything else — the carousel card, the routed case-study page at `/projects/<slug>`, the footer link, the "Systems delivered here" chips in Experience — is generated from it.

### Architecture diagrams (disabled)

Case-study pages no longer render architecture diagrams. The renderer still exists at
`src/components/ui/system-diagram.tsx` and each project still carries a `diagram` field in
`src/data/projects.ts`, but nothing imports the component, so it is excluded from the bundle.

To bring it back, add this inside the `<div className="mx-auto max-w-5xl …">` in
`src/pages/case-study.tsx` and re-add the import:

```tsx
<section className="border-t border-white/[0.06] py-14 sm:py-16 md:py-24">
  <SubHeading eyebrow="Architecture" title="How the pieces fit together" />
  <Reveal className="lg:-mx-12 xl:-mx-24">
    <SystemDiagram spec={project.diagram} />
  </Reveal>
</section>
```

### Rich text in content strings

Inside data strings you can use `**bold**` and `` `code` `` — they render as styled inline nodes.

---

## Swapping the 3D scene

`src/data/profile.ts` → `splineScene`. Create a scene at [spline.design](https://spline.design), export as **code / react**, and paste the `.splinecode` URL:

```ts
splineScene: 'https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode',
```

The current default is the interactive robot that tracks your cursor. If the scene can't load (offline, blocked network, no WebGL), the hero shows a quiet placeholder instead of breaking — see `src/components/ui/splite.tsx` and `error-boundary.tsx`.

---

## Structure

```
src/
├── App.tsx                      # routes + scroll manager + top-level error boundary
├── index.css                    # Tailwind v4 theme tokens, glass/gradient utilities, animations
├── data/                        # ← all content lives here
│   ├── profile.ts
│   ├── experience.ts
│   └── projects.ts
├── components/
│   ├── ui/                      # shadcn-style primitives
│   │   ├── aurora-background.tsx   Three.js fragment-shader aurora (pauses off-screen)
│   │   ├── splite.tsx              Spline scene, lazy + error-isolated
│   │   ├── spotlight.tsx           cursor-following radial spotlight
│   │   ├── project-carousel.tsx    Embla carousel: drag, arrows, dots, ← →, progress rail
│   │   ├── project-card.tsx        the carousel card
│   │   ├── system-diagram.tsx      architecture diagram renderer (built, not currently used)
│   │   ├── reveal.tsx              scroll-reveal wrapper + section heading
│   │   ├── counter.tsx             count-up stats
│   │   ├── rich-text.tsx           **bold** / `code` renderer
│   │   ├── marquee.tsx, badge.tsx, card.tsx, error-boundary.tsx
│   └── sections/                # navbar, hero, about, experience, work, skills, contact, footer
└── pages/
    ├── home.tsx
    └── case-study.tsx           # /projects/:slug
```

---

## Design system

- **Fonts** — Geist (display), Inter (body), Geist Mono (labels/code), loaded from Google Fonts in `index.html`.
- **Palette** — `#050506` background, emerald `#34d399` → cyan `#22d3ee` accent ramp. All tokens are in the `@theme` block of `src/index.css`; change them there and the whole site follows.
- **Accessibility** — visible focus rings, `aria` labels on carousel controls, `prefers-reduced-motion` disables animation and the shader loop, keyboard navigation on the carousel.
## Performance

Measured 57 fps average during continuous desktop scroll, with 1.7% long frames. The choices that got it there:

| Decision | Why |
| --- | --- |
| **No `backdrop-filter` on `.glass-card`** | These cards appear dozens of times per page; blurring each one is the single most expensive thing you can do to scroll performance. A layered gradient reads identically over a black page. |
| **Shader renders at 0.55× resolution, throttled to 30 fps** | The aurora is a per-pixel noise loop — the dominant frame cost. It's a soft gradient either way. Ray count and octaves are also reduced. |
| **Shader pauses off-screen and on tab blur** | IntersectionObserver + `visibilitychange`, so it costs nothing while you read the case studies. |
| **Phones get a static CSS gradient instead of the shader** | `useLowPowerMode()` also catches reduced-motion and ≤4-core / ≤4 GB devices. |
| **Spline never mounts below 768px** | The 2 MB runtime chunk isn't even fetched on mobile — verified 0 requests, 0 WebGL contexts. A CSS placeholder stands in. |
| **Carousel progress rail writes to the DOM, not state** | Embla's `scroll` event fires every frame while dragging; going through React would re-render all seven cards per frame. |
| **Film grain overlay is `min-width: 1024px` only** | A full-viewport composited layer for an effect nobody sees on a phone. |

To tune: `AuroraBackground` accepts `quality` and `fps` props, and the breakpoints live in `src/hooks/use-media-query.ts`.

---

## Before you publish — checklist

- [ ] Add your GitHub URL in `src/data/profile.ts` → `links.github` (currently a placeholder).
- [ ] Add real screenshots of the admin panel, driver app and impact dashboard if you can share them — the strongest possible addition to each case study.
- [ ] Fill in any hard numbers you have (customers served, drivers, daily pickups, review time saved) into each project's `scale` array.
- [ ] Confirm every claim matches what you can defend in an interview — the case studies are written from your own notes, but you are the one in the room.
