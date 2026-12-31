# Vertex Renovace — website

Static frontend for **Vertex Renovace s.r.o.**, a Czech construction and
renovation company. Vanilla HTML/CSS/JS, no framework, no runtime
dependencies — the browser gets one HTML file, one CSS file and one
JavaScript file.

The site is trilingual (RU / CZ / EN), has a light and a dark theme, and
ships a budget calculator with NZÚ 2026 subsidy and mortgage estimates.

---

## Layout

```
index.html          main page (the whole site is one page with anchor nav)
privacy.html        GDPR / cookie policy page (RU/CZ/EN)
css/styles.css      stylesheet source of truth
css/styles.min.css  generated, minified — this is what the pages load
js/*.js             modular sources
js/bundle.js        generated, minified — this is what the pages load
assets/             photos, logo, icons
scripts/            development tooling (see below)
tests/              Playwright end-to-end tests
server.cjs          tiny static file server for local development
vercel.json         deployment configuration and cache headers
```

`css/styles.min.css` and `js/bundle.js` are build artefacts but they are
committed, so the site can be deployed as-is without a build step on the
hosting side.

---

## Build

```bash
npm install
npm run build       # minifies js/bundle.js and css/styles.min.css
```

`npm run build` runs two steps:

1. `js/build-bundle.mjs` concatenates `i18n.js`, `calculator.js`,
   `catalog.js`, `portfolio.js` and `app.js` into a single IIFE and minifies
   it with terser.
2. `js/build-css.mjs` minifies `css/styles.css` into `css/styles.min.css`
   with lightningcss.

The bundling logic lives in `js/bundle-source.mjs` so that the build script
and the integrity test can never disagree.

> The repository path contains an `&`, which breaks the npm `.cmd` shim for
> some binaries. That is why `lint` and `test:e2e` invoke eslint and the
> Playwright CLI through `node` directly.

### Images

Photographs are stored as JPEG (the fallback) plus AVIF and WebP variants in
three widths — 480, 800 and 1200 px. `scripts/optimize-images.py`
regenerates them:

```bash
pip install "pillow[avif]"
python scripts/optimize-images.py
```

The script is an asset step, not part of the runtime build: the generated
files are committed. Run it only when the source photographs change.

---

## Development

```bash
npm run serve       # http://127.0.0.1:3000/
```

### Checks

| Command | What it does |
| --- | --- |
| `npm run check` | build + unit tests |
| `npm test` | unit tests (`node --test`) |
| `npm run lint` | eslint over `js/` |
| `npm run test:e2e` | build + Playwright end-to-end tests |
| `npm run contrast` | WCAG contrast audit with alpha compositing, both themes |
| `npm run a11y` | axe-core audit |
| `npm run targets` | lists interactive targets below 44 px |
| `npm run css:duplicates` | finds duplicated CSS rules |
| `npm run screenshot` | section screenshots, dark/light × desktop/mobile |

The contrast script (`scripts/contrast-check.mjs`) is the authoritative
gate: axe-core cannot resolve semi-transparent backgrounds and reports
them as "incomplete", while this script composites the alpha channel
against the real page background and fails the build on a violation.

`scripts/a11y-audit.mjs`, `scripts/target-size-check.mjs` and
`scripts/screenshot.mjs` need the local server to be running.

---

## Accessibility

The page targets WCAG 2.2 AA:

- Text contrast passes AA in both themes (verified by the contrast script).
- All interactive targets are at least 24×24 CSS px; standalone controls
  are 44×44 px.
- The price table is a focusable, labelled `role="region"`; on phones it
  turns into one card per row while keeping its table semantics.
- The theme switch is a single icon button whose `aria-label` names the
  *action*, not the current state.
- The cookie banner is a non-blocking bottom bar: it never traps focus,
  `Escape` dismisses it, and the decision is remembered.
- `prefers-reduced-motion` and `prefers-contrast: more` are both honoured.

---

## Deploy

The site is deployed to Vercel as a static project:

```bash
npm i -g vercel
vercel deploy --prod --yes --scope akirtas-projects
```

Production URL: <https://vertex-renovace.vercel.app>

`vercel.json` disables the build step (`"framework": null`,
`"buildCommand": null`) and serves the project directory as static output,
so the committed `css/styles.min.css` and `js/bundle.js` are what the
browser gets. `.vercelignore` keeps the development files out of the
upload.

> The personal scope (`akira77777777`) is suspended for billing reasons,
> so the team scope `akirtas-projects` is the one to deploy with.

---

## Before deploying

- The privacy policy in `privacy.html` is a working template and still needs
  a legal review for the Czech market.
- Run `npm run check` and `npm run test:e2e`; the committed build artefacts
  must be up to date with the sources.
