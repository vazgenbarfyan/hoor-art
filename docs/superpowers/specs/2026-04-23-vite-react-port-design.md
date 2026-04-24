# Port hoor-art to a Vite + React project

**Date:** 2026-04-23
**Status:** Approved by user (all three design sections)
**Goal:** Convert the current single-file `Ossvarium.html` + `app.jsx` setup into a standard Vite + React project deployable to Vercel from GitHub. Visual output must be pixel-identical to the current site.

## Stack

- **Build tool:** Vite 5
- **Framework:** React 18 (JavaScript, `.jsx` — no TypeScript)
- **Styling:** Tailwind CSS v3 (installed locally — replacing the current CDN script)
- **Animation:** `framer-motion` (npm package — replacing the current `window.Motion` global)
- **Hosting target:** Vercel (auto-detects Vite, no `vercel.json` needed)

## File layout

The conversion happens in place at `/Users/vbarfyan/Desktop/Tshirts/`. Existing files are moved to `archive/` for reference; nothing is deleted.

```
Tshirts/
├── archive/                       ← moved from project root
│   ├── Ossvarium.html
│   ├── Ossvarium-standalone.html
│   ├── hoor-art.html
│   ├── app.jsx
│   └── app-standalone.jsx
├── public/                        ← Vite public dir (empty for now; favicon later)
├── src/
│   ├── main.jsx                   ← React entry, mounts <App />, imports styles/index.css
│   ├── App.jsx                    ← top-level page component + BRAND/BRAND_CAPS constants
│   ├── data/
│   │   └── products.js            ← PRODUCTS array; sketches imported as ES modules
│   ├── components/
│   │   ├── ornaments/
│   │   │   ├── Sigil.jsx
│   │   │   ├── Crosshair.jsx
│   │   │   ├── Filigree.jsx
│   │   │   ├── OrnateDivider.jsx
│   │   │   ├── HandMark.jsx       ← also exports HandMarkSmall
│   │   │   ├── GrainLayer.jsx
│   │   │   ├── Vignette.jsx
│   │   │   └── CursorSigil.jsx
│   │   ├── Hero.jsx
│   │   ├── Collection.jsx         ← also exports CollectionTile
│   │   ├── ProductDetail.jsx      ← also exports RuneCard
│   │   ├── Lore.jsx
│   │   ├── Footer.jsx
│   │   └── Cart.jsx               ← exports CartBadge + CartDrawer
│   └── styles/
│       └── index.css              ← @tailwind directives + custom CSS from Ossvarium.html <style>
├── assets/                        ← sketch-01..04.jpg stay here, imported from src
├── screenshots/                   ← untouched (reference only, not part of build)
├── uploads/                       ← untouched (reference only, not part of build)
├── docs/                          ← this spec lives here
├── index.html                     ← Vite entry point (replaces Ossvarium.html)
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── package.json
└── .gitignore
```

## Component breakdown

The current `app.jsx` already defines ~18 named components. The split is pure file extraction — no logic changes.

| File | Components |
|------|-----------|
| `App.jsx` | `App` (top-level state, glues Hero/Collection/ProductDetail/Lore/Footer/Cart together); also defines `BRAND` and `BRAND_CAPS` constants used across the tree |
| `data/products.js` | `PRODUCTS` array — sketch images imported via ES module syntax so Vite can hash and optimize them |
| `components/ornaments/*.jsx` | The decorative SVG/visual primitives (`Sigil`, `Crosshair`, `Filigree`, `OrnateDivider`, `HandMark` + `HandMarkSmall`, `GrainLayer`, `Vignette`, `CursorSigil`) |
| `components/Hero.jsx` | `Hero` |
| `components/Collection.jsx` | `Collection`, `CollectionTile` |
| `components/ProductDetail.jsx` | `ProductDetail`, `RuneCard` |
| `components/Lore.jsx` | `Lore` |
| `components/Footer.jsx` | `Footer` |
| `components/Cart.jsx` | `CartBadge`, `CartDrawer` |

`BRAND` / `BRAND_CAPS` are passed as props to consumers (Hero, Footer, etc.). No state library — `App.jsx` `useState` for the cart and selected product, same as today.

## Tailwind configuration

`tailwind.config.js` ports the current inline config from `Ossvarium.html` verbatim:

- **Custom colors:** `bone` `#F2EDE0`, `ink` `#0B0A08`, `wine` `#1A0F14`, `blood` `#9B1C1C`, `bloodDeep` `#6B0F0F`, `bloodLight` `#D14848`, `ember` `#C73030`
- **Custom fonts:** `display` (UnifrakturCook), `hand` (Italianno), `scribble` (Caveat), `grotesque` (Cinzel), `mono` (JetBrains Mono)
- **Content paths:** `["./index.html", "./src/**/*.{js,jsx}"]`

`postcss.config.js` registers `tailwindcss` and `autoprefixer`.

## CSS handling

`src/styles/index.css` is structured as:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* custom CSS lifted verbatim from Ossvarium.html <style> block:
   .stage-bg gradient, .font-display weights, grain overlay, etc. */
```

The custom CSS rules from the current `<style>` block move in unchanged.

## Fonts

`index.html` keeps the existing Google Fonts `<link>` tag (UnifrakturCook, Cinzel, JetBrains Mono, Italianno, Dancing Script, Caveat). No build-time font hosting — CDN is fine for a marketing site.

## Asset handling

The `PRODUCTS` array currently uses string paths (`sketch: "assets/sketch-01.jpg"`). After the port:

```js
// src/data/products.js
import sketch01 from "../../assets/sketch-01.jpg";
import sketch02 from "../../assets/sketch-02.jpg";
import sketch03 from "../../assets/sketch-03.jpg";
import sketch04 from "../../assets/sketch-04.jpg";

export const PRODUCTS = [
  { id: "01", sketch: sketch01, /* ... */ },
  /* ... */
];
```

Vite then hashes, optimizes, and emits these to `dist/assets/`. No more raw string paths.

## framer-motion

Replace this line at the top of the current `app.jsx`:

```js
const { motion, AnimatePresence } = window.Motion;
```

with this import in each component file that uses it:

```js
import { motion, AnimatePresence } from "framer-motion";
```

All call sites (`<motion.div>`, `<AnimatePresence>`, variants, transitions) stay identical.

## Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## Vercel deployment

No `vercel.json`. Vercel auto-detects Vite:
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Workflow: push to GitHub → import the repo in Vercel → it builds and deploys.

`.gitignore` covers `node_modules/`, `dist/`, `.DS_Store`, and `.vercel/`.

## Out of scope

Calling these out so the implementation stays focused:

- **No component logic refactoring** — pure file extraction + import rewrites.
- **No TypeScript, ESLint, Prettier, tests, or routing.**
- **No visual changes.** The deployed site must look identical to opening `Ossvarium.html` today.
- **No standalone single-file build** — that variant is archived but not reproduced. Can be added later via `vite-plugin-singlefile` if needed.
- **No git init or push.** The user will initialize the repo and push to GitHub themselves.
- **No CMS, checkout, payment, or backend integration.**
- **`screenshots/` and `uploads/` left untouched** at the project root — reference material, not part of the build.

## Success criteria

1. `npm install && npm run dev` starts a dev server and the site renders identically to `Ossvarium.html`.
2. `npm run build` produces a `dist/` folder with hashed JS/CSS bundles and the four sketch images.
3. `npm run preview` serves the built `dist/` and the site still renders identically.
4. All current interactions still work: hero animations, opening a product detail, adding to cart, opening the cart drawer.
5. The repo can be pushed to GitHub and imported into Vercel with no extra configuration.
