# Visual baseline

Screenshots of yum-yum COLOR's main states, used to check that changes keep
the site looking the same.

This folder is its own small npm package, separate from the app, so the checks
run no matter what state the app is in. The first baseline was captured from
the Nuxt 2 site and used through the migration to Nuxt 4. It was captured again
after the redesign of the previews (app screen, typography, picture frame).

## What is captured

Two viewports: `desktop` (1280×800) and `mobile` (Pixel 7, a narrow screen, so
the app's mobile layout from its CSS media queries is used). For each:

| Image | State |
| --- | --- |
| `01-initial-viewport`, `02-initial-full` | First screen, and the whole page |
| `03-hue-circle`, `04-hue-circle-B`, `05-hue-B-full` | Hue circle, then after picking hue B |
| `06-tone-lt`, `07-tone-lt-full` | Tone buttons and the whole page after picking tone lt |
| `08`–`12-technique-*` | Dyad, Triad, Split-complementary, Analogous, Tetrad |
| `13-preview-screen`, `14-preview-typography`, `15-preview-picture` | The three previews (Dyad): app screen, type specimen, picture frame |

Images are in `baseline/<desktop|mobile>/`.

## How the screenshots are kept stable

- One-shot animations (fork rotation, butterfly) are allowed to finish.
- The app (Nuxt 4) does this itself through `window.__visualFreeze()`
  (`app/plugins/visual-freeze.client.js`). It is only defined when the browser
  is driven by automation (`navigator.webdriver`).
- For the old Nuxt 2 site (live before the migration), the same is done
  through Vue 2's `$anime` (anime.js 2.x).
- CSS animations and transitions are disabled, the mouse is moved away, the
  service worker is blocked and analytics requests are dropped.

## Commands

```sh
cd visual
npm ci
npx playwright install chromium

# Compare a site with the baseline (default: https://yumyumcolor.com)
# For the app itself: build it with `npm run generate` in the repository root,
# serve .output/public, and point VISUAL_BASE_URL at it.
VISUAL_BASE_URL=http://localhost:4173 npm run compare

# Rewrite the baseline from a site
npm run capture
```

`VISUAL_MAX_DIFF_RATIO` sets the share of pixels that may differ (default `0.01`).

Fonts and anti-aliasing differ between operating systems, so the baseline is
made on GitHub Actions (ubuntu-latest) and should be compared there too.

## CI

`.github/workflows/visual.yml`

- **Pull requests:** build the app from the pull request's branch
  (`npm run generate`), serve it on the runner and compare it with the baseline.
- **First run on a branch with no baseline:** the run captures the branch's
  build and commits the images to `visual/baseline/` on that branch.
- **Run workflow by hand:** pick `compare` or `update`, and `local` (this
  branch's build) or any URL, such as the live site or a Netlify deploy
  preview. `update` commits the new images to the branch it runs on and refuses
  to run on the default branch.
- A failed comparison uploads the Playwright report (with diff images) as an
  artifact.
