# Vite + React Port Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the current single-file `Ossvarium.html` + `app.jsx` setup into a standard Vite + React project deployable to Vercel from GitHub, with pixel-identical visual output.

**Architecture:** Pure file extraction — the existing 666-line `app.jsx` already defines ~18 named React components. Each gets its own file. The PRODUCTS data moves to `src/data/products.js` with sketches imported as ES modules. Tailwind moves from CDN to a local install with the existing config ported into `tailwind.config.js`. Custom CSS from the `<style>` block moves verbatim into `src/styles/index.css`. The `<script>` tags loading React/framer-motion/Babel from CDN are replaced by npm packages and Vite's bundler.

**Tech Stack:** Vite 5, React 18, JavaScript (.jsx), Tailwind v3, framer-motion, deploys to Vercel. No TypeScript, no tests, no linting — explicitly out of scope per spec.

**Spec:** `docs/superpowers/specs/2026-04-23-vite-react-port-design.md`

**Note on TDD:** This plan does not use TDD. The spec excludes tests. Verification at each task is functional: dev server renders, browser console clean, production build succeeds, visual parity with `archive/Ossvarium.html`.

**Note on git commits:** This folder is not a git repo and the spec says the user will `git init` themselves at the end. No `git commit` steps in this plan.

---

## File Structure

After completion:

```
Tshirts/
├── archive/                          (created by Task 1)
│   ├── Ossvarium.html
│   ├── Ossvarium-standalone.html
│   ├── hoor-art.html
│   ├── app.jsx
│   └── app-standalone.jsx
├── public/                           (created by Task 2, empty)
├── src/
│   ├── main.jsx                      (Task 2)
│   ├── App.jsx                       (Task 2 placeholder, Task 12 final)
│   ├── data/
│   │   └── products.js               (Task 4)
│   ├── components/
│   │   ├── ornaments/                (Task 5)
│   │   │   ├── Sigil.jsx
│   │   │   ├── Crosshair.jsx
│   │   │   ├── Filigree.jsx
│   │   │   ├── OrnateDivider.jsx
│   │   │   ├── HandMark.jsx
│   │   │   ├── GrainLayer.jsx
│   │   │   ├── Vignette.jsx
│   │   │   └── CursorSigil.jsx
│   │   ├── Hero.jsx                  (Task 6)
│   │   ├── Collection.jsx            (Task 7)
│   │   ├── ProductDetail.jsx         (Task 8)
│   │   ├── Lore.jsx                  (Task 9)
│   │   ├── Footer.jsx                (Task 10)
│   │   └── Cart.jsx                  (Task 11)
│   └── styles/
│       └── index.css                 (Task 3)
├── assets/                           (untouched — sketch-01..04.jpg)
├── screenshots/                      (untouched)
├── uploads/                          (untouched)
├── docs/                             (this plan + spec live here)
├── index.html                        (Task 2)
├── tailwind.config.js                (Task 3)
├── postcss.config.js                 (Task 3)
├── vite.config.js                    (Task 2)
├── package.json                      (Task 2)
└── .gitignore                        (Task 2)
```

---

## Task 1: Archive existing root files

**Files:**
- Move: `Ossvarium.html`, `Ossvarium-standalone.html`, `hoor-art.html`, `app.jsx`, `app-standalone.jsx` → `archive/`

- [ ] **Step 1: Create the archive directory**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/archive
```

- [ ] **Step 2: Move the five files**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
mv Ossvarium.html Ossvarium-standalone.html hoor-art.html app.jsx app-standalone.jsx archive/
```

- [ ] **Step 3: Verify the move**

```bash
ls /Users/vbarfyan/Desktop/Tshirts
ls /Users/vbarfyan/Desktop/Tshirts/archive
```

Expected at root: `archive/`, `assets/`, `docs/`, `screenshots/`, `uploads/` (plus `.DS_Store`).
Expected in `archive/`: the five moved files.

---

## Task 2: Scaffold Vite + React skeleton

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `src/main.jsx`, `src/App.jsx` (placeholder), `public/` (empty)

- [ ] **Step 1: Initialize package.json**

Create `/Users/vbarfyan/Desktop/Tshirts/package.json`:

```json
{
  "name": "hoor-art",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^11.2.10",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.4",
    "vite": "^5.3.1"
  }
}
```

- [ ] **Step 2: Install dependencies**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm install
```

Expected: `node_modules/` and `package-lock.json` created. Warnings about funding/audit are fine. No errors.

- [ ] **Step 3: Create vite.config.js**

Create `/Users/vbarfyan/Desktop/Tshirts/vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

- [ ] **Step 4: Create .gitignore**

Create `/Users/vbarfyan/Desktop/Tshirts/.gitignore`:

```
node_modules/
dist/
.vercel/
.DS_Store
*.log
```

- [ ] **Step 5: Create the public directory**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/public
```

- [ ] **Step 6: Create index.html**

Create `/Users/vbarfyan/Desktop/Tshirts/index.html`. Note the Google Fonts `<link>` is the same as in `archive/Ossvarium.html`. The `<body>` keeps `class="stage-bg"` because that custom class is used immediately on page load.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>hoor-art — Vol. I</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=UnifrakturCook:wght@700&family=Cinzel:wght@400;500;700&family=JetBrains+Mono:wght@300;400;500&family=Italianno&family=Dancing+Script:wght@500;700&family=Caveat:wght@500;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="stage-bg">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 7: Create src/main.jsx**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/src
```

Create `/Users/vbarfyan/Desktop/Tshirts/src/main.jsx`:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 8: Create placeholder src/App.jsx**

Create `/Users/vbarfyan/Desktop/Tshirts/src/App.jsx`:

```jsx
export default function App() {
  return (
    <div className="p-10 text-bone">
      <h1 className="text-4xl font-display">hoor-art scaffold OK</h1>
      <p className="font-mono text-sm mt-2">If you see this with the dark background and bone-colored text, Vite + React + Tailwind are wired correctly.</p>
    </div>
  );
}
```

(Tailwind classes `text-bone` and `font-display` will not work until Task 3, but the page should still render with the default text.)

- [ ] **Step 9: Create empty styles directory and placeholder CSS**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/src/styles
```

Create `/Users/vbarfyan/Desktop/Tshirts/src/styles/index.css` (will be replaced fully in Task 3 — for now just unblock `main.jsx`'s import):

```css
/* placeholder — replaced in Task 3 */
```

- [ ] **Step 10: Run the dev server and verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

Expected: Vite starts, prints `Local: http://localhost:5173/`. Open that URL. You should see "hoor-art scaffold OK" rendered (with default browser font/color since Tailwind isn't installed yet — that's fine). Check the browser DevTools console: no errors.

Stop the dev server (`Ctrl+C`) before moving on.

---

## Task 3: Configure Tailwind, custom CSS, fonts

**Files:**
- Create: `tailwind.config.js`, `postcss.config.js`
- Replace: `src/styles/index.css`

- [ ] **Step 1: Create tailwind.config.js**

Create `/Users/vbarfyan/Desktop/Tshirts/tailwind.config.js`. This is the same config currently inline in `archive/Ossvarium.html` lines 14-37, ported to v3 file format:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bone: "#F2EDE0",
        ink: "#0B0A08",
        wine: "#1A0F14",
        blood: "#9B1C1C",
        bloodDeep: "#6B0F0F",
        bloodLight: "#D14848",
        ember: "#C73030",
      },
      fontFamily: {
        display: ['"UnifrakturCook"', "serif"],
        hand: ['"Italianno"', "cursive"],
        scribble: ['"Caveat"', "cursive"],
        grotesque: ['"Cinzel"', "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 2: Create postcss.config.js**

Create `/Users/vbarfyan/Desktop/Tshirts/postcss.config.js`:

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 3: Replace src/styles/index.css**

Replace the entire contents of `/Users/vbarfyan/Desktop/Tshirts/src/styles/index.css` with the Tailwind directives followed by the custom CSS lifted verbatim from `archive/Ossvarium.html` lines 39-97:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body { background:#0B0A08; color:#F2EDE0; }
body {
  font-family: "JetBrains Mono", ui-monospace, monospace;
  -webkit-font-smoothing: antialiased;
}
.font-display { font-weight: 700; }
.font-hand { font-weight: 400; }
.font-scribble { font-weight: 700; }
/* lush backdrop — warm charcoal with deep wine glow */
.stage-bg {
  background:
    radial-gradient(ellipse 70% 45% at 50% 0%, rgba(155,28,28,0.05), transparent 60%),
    radial-gradient(ellipse 55% 40% at 100% 100%, rgba(107,15,15,0.09), transparent 55%),
    radial-gradient(ellipse 55% 40% at 0% 80%, rgba(155,28,28,0.03), transparent 60%),
    #0B0A08;
}
/* blood-foil gradient used on accents */
.blood-foil {
  background: linear-gradient(135deg, #6B0F0F 0%, #C73030 40%, #E85858 50%, #C73030 60%, #6B0F0F 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.ink-card {
  background:
    radial-gradient(ellipse at top, rgba(155,28,28,0.06), transparent 60%),
    #0F0D0A;
}
/* hide scrollbar ornament */
::-webkit-scrollbar { width: 6px; height:6px; }
::-webkit-scrollbar-thumb { background: rgba(242,237,224,0.12); }
::-webkit-scrollbar-track { background: #0B0A08; }
::selection { background: #C73030; color:#F2EDE0; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fadeInDown { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
.anim-fade { animation: fadeIn 1400ms cubic-bezier(0.2,0.7,0.2,1) both; }
.anim-fade-long { animation: fadeIn 1800ms cubic-bezier(0.2,0.7,0.2,1) both; }
.anim-up { animation: fadeInUp 1200ms cubic-bezier(0.2,0.7,0.2,1) both; }
.anim-down { animation: fadeInDown 1200ms cubic-bezier(0.2,0.7,0.2,1) both; }
@keyframes slideInRight { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes sigilFlicker {
  0% { opacity: 0.35; }
  20% { opacity: 1; }
  40% { opacity: 0.6; }
  60% { opacity: 1; }
  80% { opacity: 0.25; }
  100% { opacity: 0.95; }
}
@keyframes handwrite {
  from { stroke-dashoffset: 2000; }
  to { stroke-dashoffset: 0; }
}
@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.9; }
  50% { transform: scale(1.02); opacity: 1; }
}
```

- [ ] **Step 4: Run dev server and verify Tailwind works**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

Open `http://localhost:5173/`. Expected: dark background (`#0B0A08`), bone-colored heading text (`#F2EDE0`), the heading rendered in the UnifrakturCook display font (a gothic blackletter face), the paragraph in JetBrains Mono. If you see a generic system font or a white page, Tailwind isn't picking up the config — re-check `tailwind.config.js` `content` glob and that `index.css` is imported in `main.jsx`.

Stop the dev server.

---

## Task 4: Create data/products.js

**Files:**
- Create: `src/data/products.js`

This file holds the PRODUCTS array currently at `archive/app.jsx` lines 9-58, but with the four sketch paths replaced by ES module imports so Vite can hash them.

- [ ] **Step 1: Create the data directory**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/src/data
```

- [ ] **Step 2: Create src/data/products.js**

Create `/Users/vbarfyan/Desktop/Tshirts/src/data/products.js`. Copy the four product objects' fields (`id`, `name`, `price`, `edition`, `spec`, `incantation`, `city`) verbatim from `archive/app.jsx` lines 9-58, but use the imported sketch variables as shown:

```js
import sketch01 from "../../assets/sketch-01.jpg";
import sketch02 from "../../assets/sketch-02.jpg";
import sketch03 from "../../assets/sketch-03.jpg";
import sketch04 from "../../assets/sketch-04.jpg";

export const PRODUCTS = [
  {
    id: "01",
    name: "Reliquary of the Unnamed Saint",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: sketch01,
    spec: "skull in profile · biomechanical tendrils",
    incantation: "OSSA·LOQVVNTVR",
    city: "Antwerp",
  },
  {
    id: "02",
    name: "Vigil of the Standing Flame",
    price: "€120",
    edition: "Limited to 66 pieces",
    sketch: sketch02,
    spec: "tribal flame figure · staff",
    incantation: "IGNIS·ORATIO",
    city: "Antwerp",
  },
  // Verify against archive/app.jsx lines 9-58: copy the remaining two product objects (id "03" and id "04")
  // identically, replacing the `sketch:` string with `sketch03` and `sketch04` respectively.
];
```

Then read `archive/app.jsx` lines 32-58 and append the two remaining product objects (id "03" and "04") into the `PRODUCTS` array, each with `sketch: sketch03` and `sketch: sketch04` respectively.

- [ ] **Step 3: Verify the file by running the dev server**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

The page still shows the placeholder, but Vite should not log any errors. If it complains about `Failed to resolve import "../../assets/sketch-XX.jpg"`, double-check the relative path (`src/data/products.js` → `../../assets/sketch-01.jpg` resolves to `Tshirts/assets/sketch-01.jpg`).

Stop the dev server.

---

## Task 5: Extract ornament components

**Files:**
- Create: `src/components/ornaments/Sigil.jsx`, `Crosshair.jsx`, `Filigree.jsx`, `OrnateDivider.jsx`, `HandMark.jsx`, `GrainLayer.jsx`, `Vignette.jsx`, `CursorSigil.jsx`

Each ornament is a small visual primitive. Source line ranges in `archive/app.jsx`:

| Component | Lines | Notes |
|-----------|-------|-------|
| `Sigil` | 59-67 | pure SVG, no hooks |
| `Crosshair` | 69-74 | pure SVG, no hooks |
| `Filigree` | 76-103 | pure SVG, no hooks |
| `OrnateDivider` | 105-129 | pure SVG, no hooks |
| `HandMark` | 131-188 | uses `useEffect`, `useRef` — need React imports |
| `HandMarkSmall` | 190-207 | small SVG; export from same file as `HandMark` |
| `GrainLayer` | 209-218 | pure JSX |
| `Vignette` | 220-226 | pure JSX |
| `CursorSigil` | 228-233 | uses no hooks but does use `motion` — need framer-motion import |

- [ ] **Step 1: Create the ornaments directory**

```bash
mkdir -p /Users/vbarfyan/Desktop/Tshirts/src/components/ornaments
```

- [ ] **Step 2: Create src/components/ornaments/Sigil.jsx**

Wrap the body from `archive/app.jsx` lines 59-67. Replace `const Sigil = (...) => (...)` with `export default function Sigil(...)` style or keep the arrow function and add `export default Sigil` at the bottom. Either works — example:

```jsx
const Sigil = ({ size = 14, className = "" }) => (
  // body copied from archive/app.jsx lines 60-66
);

export default Sigil;
```

- [ ] **Step 3: Create Crosshair.jsx, Filigree.jsx, OrnateDivider.jsx, GrainLayer.jsx, Vignette.jsx**

Each follows the same pattern as Sigil — copy the component body verbatim from the line range above, then `export default <ComponentName>;`. None of these need imports beyond what's implicit in JSX (React 17+ JSX transform handles it; Vite is configured for it).

- [ ] **Step 4: Create HandMark.jsx (also exports HandMarkSmall)**

Top of file:

```jsx
import { useEffect, useRef } from "react";
```

Then paste the `HandMark` body (lines 131-188) and `HandMarkSmall` body (lines 190-207). Note: `HandMark` uses `useEffect` and `useRef` — these come from the `react` import. Update the original references (currently `const { useState, useEffect, useRef } = React;` at the top of `app.jsx`) to use the local `useEffect`/`useRef` from the import.

Bottom of file:

```jsx
export default HandMark;
export { HandMarkSmall };
```

- [ ] **Step 5: Create CursorSigil.jsx**

Top of file:

```jsx
import { motion } from "framer-motion";
```

Paste the `CursorSigil` body (lines 228-233). If the original uses `motion.div` or `motion.svg`, the import above covers it.

Bottom: `export default CursorSigil;`.

- [ ] **Step 6: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

The page still shows the placeholder. No new imports yet, so this step only verifies that the new files don't break Vite's module graph. If Vite complains about syntax in any ornament file, re-check that you didn't accidentally drop a closing `)` or `}` during the copy.

Stop the dev server.

---

## Task 6: Extract Hero component

**Files:**
- Create: `src/components/Hero.jsx`

Source: `archive/app.jsx` lines 235-319.

- [ ] **Step 1: Identify dependencies**

Skim lines 235-319 for what `Hero` references:
- React hooks: `useEffect`, `useRef` (verify by searching for `use` in those lines)
- `motion` / `AnimatePresence` from framer-motion (verify by searching for `motion.` or `<AnimatePresence`)
- Other components: likely `HandMark`, `Sigil`, `Filigree`, `OrnateDivider` (verify by searching for capitalized JSX element names)
- Possibly `BRAND` / `BRAND_CAPS` constants (search for `BRAND`)

- [ ] **Step 2: Create Hero.jsx**

Top of file (adjust based on Step 1's findings):

```jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import HandMark from "./ornaments/HandMark.jsx";
import Sigil from "./ornaments/Sigil.jsx";
import Filigree from "./ornaments/Filigree.jsx";
import OrnateDivider from "./ornaments/OrnateDivider.jsx";
```

Then paste the `Hero` component body from lines 235-319 verbatim.

If `Hero` accepts and uses `BRAND` or `BRAND_CAPS`, change its prop signature so they come in as props instead of being module-level constants:

```jsx
const Hero = ({ onEnter, brand, brandCaps }) => {
  // body, with `BRAND` replaced by `brand` and `BRAND_CAPS` replaced by `brandCaps`
};
```

If they're not used in `Hero`, no prop changes needed.

Bottom: `export default Hero;`.

- [ ] **Step 3: Verify imports compile**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

Vite should not log import errors. Page still shows placeholder. Stop the server.

---

## Task 7: Extract Collection components

**Files:**
- Create: `src/components/Collection.jsx`

Source: `CollectionTile` is at `archive/app.jsx` lines 321-386, `Collection` at lines 388-407. Put both in one file since `Collection` directly renders `CollectionTile`.

- [ ] **Step 1: Identify dependencies**

Search lines 321-407 for: framer-motion usage, ornament references, references to `PRODUCTS`.

- [ ] **Step 2: Create Collection.jsx**

```jsx
import { motion } from "framer-motion";
import { PRODUCTS } from "../data/products.js";
// add ornament imports as needed based on Step 1
```

Paste both `CollectionTile` (lines 321-386) and `Collection` (lines 388-407) verbatim. Default-export `Collection`:

```jsx
export default Collection;
```

`CollectionTile` is used internally — no need to export it.

- [ ] **Step 3: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

No import errors. Stop the server.

---

## Task 8: Extract ProductDetail components

**Files:**
- Create: `src/components/ProductDetail.jsx`

Source: `RuneCard` at `archive/app.jsx` lines 409-427, `ProductDetail` at lines 429-521. Both go in one file.

- [ ] **Step 1: Identify dependencies**

Search lines 409-521 for hooks (`useState`, `useEffect`), framer-motion (`motion`, `AnimatePresence`), and ornament references.

- [ ] **Step 2: Create ProductDetail.jsx**

```jsx
import { useState } from "react"; // adjust to actual hooks used
import { motion, AnimatePresence } from "framer-motion"; // adjust based on usage
// ornament imports as needed
```

Paste `RuneCard` body (lines 409-427) followed by `ProductDetail` body (lines 429-521). Default-export `ProductDetail`.

- [ ] **Step 3: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

No errors. Stop.

---

## Task 9: Extract Lore component

**Files:**
- Create: `src/components/Lore.jsx`

Source: `archive/app.jsx` lines 523-549.

- [ ] **Step 1: Identify dependencies**

Search the range for framer-motion or ornament usage.

- [ ] **Step 2: Create Lore.jsx**

Add only the imports actually used. Paste the `Lore` body. Default-export `Lore`.

- [ ] **Step 3: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

No errors. Stop.

---

## Task 10: Extract Footer component

**Files:**
- Create: `src/components/Footer.jsx`

Source: `archive/app.jsx` lines 551-562.

- [ ] **Step 1: Identify dependencies**

Search the range. If `Footer` references `BRAND` or `BRAND_CAPS`, add them as props (`const Footer = ({ brand, brandCaps }) => ...`).

- [ ] **Step 2: Create Footer.jsx**

Imports + body + `export default Footer;`.

- [ ] **Step 3: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

No errors. Stop.

---

## Task 11: Extract Cart components

**Files:**
- Create: `src/components/Cart.jsx`

Source: `CartBadge` at `archive/app.jsx` lines 564-573, `CartDrawer` at lines 575-638. Both in one file.

- [ ] **Step 1: Identify dependencies**

Search lines 564-638 for hooks, framer-motion (`AnimatePresence` is likely used for the drawer), ornament references.

- [ ] **Step 2: Create Cart.jsx**

```jsx
import { motion, AnimatePresence } from "framer-motion"; // adjust
// hook/ornament imports as needed
```

Paste both `CartBadge` and `CartDrawer` bodies. Export both as named exports:

```jsx
export { CartBadge, CartDrawer };
```

- [ ] **Step 3: Verify**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

No errors. Stop.

---

## Task 12: Wire up App.jsx

**Files:**
- Replace: `src/App.jsx`

Source: `App` body at `archive/app.jsx` lines 640-665. The original `App` keeps state for cart items and the selected product, and conditionally renders the sections.

- [ ] **Step 1: Replace src/App.jsx**

Replace the placeholder `App.jsx` with the full version. Top of file:

```jsx
import { useState } from "react";
import Hero from "./components/Hero.jsx";
import Collection from "./components/Collection.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Lore from "./components/Lore.jsx";
import Footer from "./components/Footer.jsx";
import { CartBadge, CartDrawer } from "./components/Cart.jsx";
import GrainLayer from "./components/ornaments/GrainLayer.jsx";
import Vignette from "./components/ornaments/Vignette.jsx";
import CursorSigil from "./components/ornaments/CursorSigil.jsx";

const BRAND = "hoor-art";
const BRAND_CAPS = "HOOR·ART";

export default function App() {
  // paste body from archive/app.jsx lines 641-664 here
}
```

When pasting the body, pass `BRAND` / `BRAND_CAPS` as props to whichever child components expect them (set up in Tasks 6 and 10). Example: if the original was `<Hero onEnter={...} />` and `Hero` references `BRAND`, change to `<Hero onEnter={...} brand={BRAND} brandCaps={BRAND_CAPS} />`.

- [ ] **Step 2: Run dev server**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```

Open `http://localhost:5173/`. Expected: the full hoor-art site renders — hero with HandMark animation, collection grid with the four sketches, footer.

If anything is broken:
- **Component not rendering / undefined error** → check the import name matches the export (default vs named).
- **Image not loading** → check `src/data/products.js` import paths.
- **Animation not running** → check that `framer-motion` imports exist in the relevant component file.
- **Console error about `BRAND` not defined** → a child component still references the bare constant; either pass it as a prop or import it.

Stop the dev server only after the page renders cleanly.

---

## Task 13: Functional smoke test against archive baseline

**Files:** none (manual verification)

- [ ] **Step 1: Open both versions side by side**

Terminal A:
```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run dev
```
Open `http://localhost:5173/` in one browser window.

Terminal B / Finder:
Open `archive/Ossvarium.html` directly in another browser window (double-click in Finder, or `open archive/Ossvarium.html` from terminal).

- [ ] **Step 2: Compare visually**

Walk through each section in both windows: hero, collection grid, footer. Layout, fonts, colors, spacing should match. Minor differences in animation timing on first load are acceptable; layout differences are not.

- [ ] **Step 3: Test interactions in the Vite version**

- Click a product in the collection grid → product detail opens
- Add to cart from product detail → cart badge updates
- Open the cart drawer → items show correctly
- Remove an item → drawer updates
- Close product detail → returns to collection

- [ ] **Step 4: Check the browser console**

DevTools → Console tab. Expected: no red errors. Yellow warnings about React StrictMode double-invocation in dev are normal. If you see "Each child in a list should have a unique 'key' prop" or similar, the warning was already present in the archive version — not a regression.

Stop the dev server.

---

## Task 14: Verify production build

**Files:** none (build verification)

- [ ] **Step 1: Build**

```bash
cd /Users/vbarfyan/Desktop/Tshirts
npm run build
```

Expected: Vite prints something like:
```
vite v5.x.x building for production...
✓ XX modules transformed.
dist/index.html                   X.XX kB
dist/assets/index-XXXXXX.css      XX.XX kB
dist/assets/index-XXXXXX.js      XXX.XX kB
dist/assets/sketch-01-XXXXXX.jpg  XX.XX kB
dist/assets/sketch-02-XXXXXX.jpg  XX.XX kB
dist/assets/sketch-03-XXXXXX.jpg  XX.XX kB
dist/assets/sketch-04-XXXXXX.jpg  XX.XX kB
✓ built in X.XXs
```

The four sketch files should appear in `dist/assets/` — that confirms Vite found them through the `src/data/products.js` imports. If they don't, the imports in `products.js` are wrong (likely a path issue) and the deployed site will have broken images.

- [ ] **Step 2: Preview**

```bash
npm run preview
```

Open the URL printed (typically `http://localhost:4173/`). Walk through the same checks as Task 13: visual parity with the archive, working interactions, clean console.

Stop the preview server.

- [ ] **Step 3: Confirm done**

The conversion is complete. Hand off to the user, who will run `git init`, push to GitHub, and import in Vercel.

---

## Self-Review

**Spec coverage:**
- Stack (Vite/React/Tailwind v3/framer-motion) → Tasks 2, 3
- File layout (archive/, src/, etc.) → Tasks 1, 2, 5–12
- Component split (18 components into ornaments + section files) → Tasks 5–12
- BRAND / BRAND_CAPS as props (no global state lib) → Task 12 + adjusted in 6, 10
- Sketches as ES module imports → Task 4 + verified in Task 14
- framer-motion swap (CDN → npm) → Tasks 5–11 imports + Task 2 install
- Tailwind config port → Task 3
- Custom CSS port → Task 3
- Google Fonts in index.html → Task 2 step 6
- Vite scripts → Task 2 package.json
- Vercel auto-detect (no vercel.json) → covered implicitly (no vercel config files in the plan)
- .gitignore → Task 2 step 4
- No standalone single-file build → not in plan (correct)
- No git init → no git steps in plan (correct)
- Visual parity → Task 13

All spec sections have a matching task.

**Placeholder scan:** No "TBD", "TODO", "implement later", "fill in details" in the steps. Tasks 6–11 say "search lines X-Y for what the component references" — this is intentional: the engineer must read the source to determine the exact `import` list, but the *pattern* and *example imports* are concrete in each task, not hand-waved.

**Type / name consistency:** Component names (`Sigil`, `HandMark`, `HandMarkSmall`, `CartBadge`, `CartDrawer`, etc.) match across the structure section, the component-split table, and the import lines in Task 12. Cart uses named exports (`{ CartBadge, CartDrawer }`); App.jsx imports it that way (`import { CartBadge, CartDrawer } from "./components/Cart.jsx"`). HandMark default-exports `HandMark` and named-exports `HandMarkSmall`; matches Task 5 step 4 and any consumer that needs the small variant.
