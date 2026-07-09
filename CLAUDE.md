# React Boilerplate — Conventions

Reusable Vite + React boilerplate meant to be copied into new projects. These
conventions are strict — deviating from them defeats the point of the
boilerplate.

## Stack constraints

- **Vite + React**, JavaScript only — no TypeScript.
- **Vanilla CSS only** — no Tailwind, no CSS-in-JS, no Sass/Less/PostCSS
  plugins.
- **Vanilla JavaScript** — no utility libraries (no lodash, no date-fns, etc).
- **Swiper** (`swiper` on npm) is the *only* allowed third-party runtime
  dependency, and only for slider/carousel functionality. Do not add other
  runtime dependencies without explicit sign-off.

## Folder structure

```
src/
├── assets/          # images, fonts, svgs
├── components/      # reusable UI (Button, Slider, Modal)
│   └── Slider/
│       ├── Slider.jsx
│       └── Slider.css
├── layouts/         # page shells (Header, Footer, MainLayout)
├── pages/           # route-level components
├── hooks/           # custom hooks (useMediaQuery, useScrollLock)
├── utils/           # pure helpers
├── styles/
│   ├── reset.css    # normalize defaults
│   ├── variables.css# CSS custom properties (design tokens)
│   └── global.css   # base styles
├── App.jsx
└── main.jsx
```

`main.jsx` imports the stylesheets in this order: `reset.css` →
`variables.css` → `global.css`, before `App.jsx`.

## Component contract

Every component lives in `components/<Name>/` with exactly:

- `<Name>.jsx`
- `<Name>.css`

Rules for every component:

1. **BEM-style class names** (`block__element--modifier`), scoped by the
   component name, to prevent global collisions — e.g. `.slider__track`,
   `.button--primary`, `.modal__overlay`.
2. **No hardcoded colors, spacing, radii, shadows, or font values.** Every
   such value must reference a token from `styles/variables.css`
   (`var(--color-primary)`, `var(--space-4)`, etc). If a token you need
   doesn't exist yet, add it to `variables.css` rather than hardcoding.
3. **JSDoc on every non-obvious component/hook** describing props and
   giving a short usage example. Trivial components can skip this if the
   props are self-explanatory from naming.
4. **Self-contained**: a component should not depend on global page layout
   to render correctly — it should work if dropped into any page.

## Theming

All design tokens live in `src/styles/variables.css` — colors, typography,
spacing scale, radii, shadows, motion, and a `prefers-color-scheme: dark`
override block. To re-skin this boilerplate for a new project, edit only
this file; component CSS should never need to change.

## Routing

There is no router library — `react-router-dom` and friends are runtime
dependencies, and Swiper is the only one allowed. `App.jsx` implements a
minimal hand-rolled router instead: a `ROUTES` map of pathname → lazy page,
`window.history.pushState` for navigation, and a `popstate` listener to
handle the browser back/forward buttons. `MainLayout` intercepts nav-link
clicks and calls `onNavigate` rather than doing a full page load.

Add a new page by adding it to the `ROUTES` map in `App.jsx` as a `lazy`
import and a link in `MainLayout`'s `NAV_LINKS`. If a project's routing
needs grow past simple path matching (nested routes, params, guards),
swap in a real router at that point — this exists to keep the boilerplate
dependency-free by default, not as a mandate to hand-roll routing forever.

## Performance

- Import only the specific Swiper modules a component uses (e.g.
  `Navigation`, `Pagination`, `Autoplay`) — never the full Swiper bundle.
- Route-level components in `pages/` are lazy-loaded via `React.lazy` +
  `Suspense`, not statically imported into `App.jsx`.
- No dead code, no unused exports, no speculative abstractions — build only
  what's needed now.

## Code style

- Clear, descriptive names over clever one-liners.
- No comments explaining *what* code does — only *why*, when a decision is
  non-obvious (e.g. a workaround, a subtle invariant).
- Functional components with hooks only — no class components.
