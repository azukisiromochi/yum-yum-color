import { test, expect } from '@playwright/test'
import { openApp, selectHue, selectTone, selectTechnique } from './helpers.js'

// The main states of yum-yum COLOR. Each test starts from a fresh page load.
// Images live in baseline/<desktop|mobile>/<name>.png.

const TECHNIQUES = [
  ['dyad', 'Dyad'],
  ['triad', 'Triad'],
  ['split-comp', 'Split-complementary'],
  ['analogous', 'Analogous'],
  ['tetrad', 'Tetrad']
]

// Make the window tall enough to show the whole page, so no element capture
// has to scroll: on the phone layout a capture after scrolling was sometimes
// taken a pixel or a few off. Then let the page settle.
async function showWholePage(page) {
  const { width } = page.viewportSize()
  await page.setViewportSize({ width, height: 3200 })
  await page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(() => requestAnimationFrame(resolve))))
}

test.beforeEach(async ({ page, baseURL }) => {
  await openApp(page, baseURL)
})

test('initial screen', async ({ page }) => {
  await expect(page).toHaveScreenshot('01-initial-viewport.png')
  await expect(page).toHaveScreenshot('02-initial-full.png', { fullPage: true })
})

test('hue circle', async ({ page }) => {
  await expect(page.locator('#hue-circle-container')).toHaveScreenshot('03-hue-circle.png')
  // Picking a hue recolours the tone buttons and every technique below.
  await selectHue(page, 'B')
  await expect(page.locator('#hue-circle-container')).toHaveScreenshot('04-hue-circle-B.png')
  await expect(page).toHaveScreenshot('05-hue-B-full.png', { fullPage: true })
})

test('tone selection', async ({ page }) => {
  await selectTone(page, 'lt')
  await expect(page.locator('#tone-container')).toHaveScreenshot('06-tone-lt.png')
  await expect(page).toHaveScreenshot('07-tone-lt-full.png', { fullPage: true })
})

test.describe('techniques', () => {
  TECHNIQUES.forEach(([value, label], i) => {
    test(label, async ({ page }) => {
      await selectTechnique(page, value)
      await showWholePage(page)
      await expect(page.locator('#color-scheme-container')).toHaveScreenshot(
        `${String(8 + i).padStart(2, '0')}-technique-${value}.png`
      )
    })
  })
})

test('previews', async ({ page }) => {
  const dyad = page.locator('.is-dyad')
  await showWholePage(page)
  await expect(dyad.locator('.screen')).toHaveScreenshot('13-preview-screen.png')
  await expect(dyad.locator('.typography')).toHaveScreenshot('14-preview-typography.png')
  await expect(dyad.locator('.picture-container')).toHaveScreenshot('15-preview-picture.png')
})
