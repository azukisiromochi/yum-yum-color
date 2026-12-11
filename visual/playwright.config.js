// Visual baseline for yum-yum COLOR.
//
// capture: npm run capture   -> (re)writes baseline/ from VISUAL_BASE_URL
// compare: npm run compare   -> compares VISUAL_BASE_URL against baseline/
//
// VISUAL_BASE_URL defaults to the live site. Point it at a local build or a
// Netlify deploy preview to check a migration against the live baseline.
import { defineConfig, devices } from '@playwright/test'

const baseURL = process.env.VISUAL_BASE_URL || 'https://yumyumcolor.com'
const maxDiffPixelRatio = Number(process.env.VISUAL_MAX_DIFF_RATIO || 0.01)

export default defineConfig({
  testDir: './tests',
  // One folder per viewport, no OS suffix. Baselines are made on CI
  // (ubuntu-latest), so compare them on CI too: fonts and anti-aliasing
  // differ between operating systems.
  snapshotPathTemplate: '{testDir}/../baseline/{projectName}/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'on-failure' }]],
  expect: {
    toHaveScreenshot: {
      // Per-pixel colour tolerance (0..1) and the share of pixels that may differ.
      threshold: 0.2,
      maxDiffPixelRatio,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css'
    }
  },
  use: {
    baseURL,
    // The live site registers a PWA service worker; keep every run fresh.
    serviceWorkers: 'block',
    locale: 'ja-JP',
    timezoneId: 'Asia/Tokyo',
    colorScheme: 'light',
    trace: 'retain-on-failure'
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } }
    },
    {
      // A phone: narrow screen, so the app's mobile layout (CSS media queries) applies.
      name: 'mobile',
      use: { ...devices['Pixel 7'] }
    }
  ]
})
