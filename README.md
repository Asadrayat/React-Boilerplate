# React Boilerplate

A Vite + React starter meant to be **copied into new projects**, not built
on in place. It ships with a token-based CSS theme, three reusable
components, and a dependency-free router — see `CLAUDE.md` for the full
conventions this boilerplate follows (and enforces).

## Stack

- Vite + React, plain JavaScript (no TypeScript)
- Vanilla CSS only, themed through CSS custom properties
- [Swiper](https://swiperjs.com/) — the only third-party runtime dependency,
  used only for slider/carousel UI
- No router library — a minimal hand-rolled router lives in `App.jsx`

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run lint      # eslint
npm run preview  # preview the production build locally
```

## Reusing this for a new project

1. Copy the whole project, rename it in `package.json`, and run `npm install`.
2. **Re-skin via `src/styles/variables.css` only.** Every color, spacing,
   radius, shadow, and font value used anywhere in the app is a token
   defined here (including a `prefers-color-scheme: dark` override block).
   Component CSS should never need to change for a new brand.
3. Swap the placeholder favicon in `public/favicon.svg`.
4. Replace the content of `src/pages/Home.jsx` with your real landing page,
   and delete `src/pages/About.jsx` if you don't need it.
5. Add new routes by adding a `lazy` import to the `ROUTES` map in
   `App.jsx` and a link in `MainLayout`'s `NAV_LINKS`.

## What's included

| Path | Purpose |
|---|---|
| `src/styles/` | `reset.css` → `variables.css` (design tokens) → `global.css`, imported in that order in `main.jsx` |
| `src/components/Slider` | Thin wrapper around Swiper — pass children, get a themed carousel with navigation/pagination/autoplay |
| `src/components/Button` | `variant` (primary/secondary/outline) + `size` (sm/md/lg) |
| `src/components/Modal` | Portal-rendered dialog, closes on Escape/overlay-click, locks body scroll |
| `src/layouts/MainLayout` | Nav header + footer shell wrapping every route |
| `src/pages/` | Route-level components, lazy-loaded from `App.jsx` |
| `src/hooks/useMediaQuery` | Example hook — tracks a CSS media query's match state |
| `src/utils/cn` | Example pure helper — joins class names, skipping falsy values, for conditional BEM modifiers |

Each component folder contains exactly a `.jsx` and a `.css` file, uses
BEM-style class names, and pulls every visual value from
`variables.css` — see `CLAUDE.md` for the full component contract before
adding new ones.
# React-Boilerplate
