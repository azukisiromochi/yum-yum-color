# Visual baseline

Screenshots of yum-yum COLOR's main states, used to check that the renewal
(Nuxt upgrade, Sass removal and so on) keeps the site looking the same.

This folder is its own small npm package, separate from the app. The app still
runs on Nuxt 2 and node-sass, which do not install on current Node, so keeping
Playwright here lets the checks run no matter what state the app is in.

## What is captured

Two viewports: `desktop` (1280×800) and `mobile` (Pixel 7, with a phone user
agent so the app's mobile layout is used). For each:

| Image | State |
| --- | --- |
| `01-initial-viewport`, `02-initial-full` | First screen, and the whole page |
| `03-hue-circle`, `04-hue-circle-B`, `05-hue-B-full` | Hue circle, then after picking hue B |
| `06-tone-lt`, `07-tone-lt-full` | Tone buttons and the whole page after picking tone lt |
| `08`–`12-technique-*` | Dyad, Triad, Split-complementary, Analogous, Tetrad |
| `13-preview-card`, `14-preview-animation`, `15-preview-picture` | The three previews (Dyad) |

Images are in `baseline/<desktop|mobile>/`.

## How the screenshots are kept stable

- One-shot animations (fork rotation, butterfly) are allowed to finish, and the
  looping preview animation is stopped at its first frame. For the current app
  this goes through Vue 2's `$anime` (anime.js 2.x).
- A new version of the app can instead expose `window.__visualFreeze()`: it
  should finish or skip running animations, stop looping ones at a fixed frame,
  and resolve when the page is still. It is used first when present.
- CSS animations and transitions are disabled, the mouse is moved away, the
  service worker is blocked and analytics requests are dropped.

## Commands

```sh
cd visual
npm ci
npx playwright install chromium

# Compare a site with the baseline (default: https://yumyumcolor.com)
VISUAL_BASE_URL=http://localhost:3000 npm run compare

# Rewrite the baseline from a site
npm run capture
```

`VISUAL_MAX_DIFF_RATIO` sets the share of pixels that may differ (default `0.01`).

Fonts and anti-aliasing differ between operating systems, so the baseline is
made on GitHub Actions (ubuntu-latest) and should be compared there too.

## CI

`.github/workflows/visual.yml`

- **Pull requests:** compare the live site with the baseline. This shows the
  tooling works and the live site still matches. It does not build the pull
  request's own code yet; later work points it at a Netlify deploy preview.
- **First run on a branch with no baseline:** the pull request run captures the
  live site and commits the images to `visual/baseline/` on that branch.
- **Run workflow by hand** (once this file is on the default branch): pick
  `compare` or `update` and any URL. `update` commits the new images to the
  branch it runs on and refuses to run on the default branch.
- A failed comparison uploads the Playwright report (with diff images) as an
  artifact.
