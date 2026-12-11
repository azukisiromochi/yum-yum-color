// Helpers that put yum-yum COLOR into a stable, repeatable state before a screenshot.

// Order of the 12 hues on the hue circle, as in store/colorTone.js.
export const HUES = ['Y', 'YG', 'G', 'GB', 'gB', 'B', 'V', 'P', 'RP', 'R', 'rO', 'yO']

// Only the site itself, Google Fonts and the Buy Me a Coffee button image in the
// footer load. Anything else would add noise: analytics (and a page view) on every
// run, and on Netlify deploy previews the Netlify Drawer toolbar, which floats over
// the page.
const ALLOWED_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.buymeacoffee.com']

export async function openApp(page, baseURL) {
  const siteHost = new URL(baseURL).host
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    const allowed =
      !url.protocol.startsWith('http') ||
      url.host === siteHost ||
      ALLOWED_HOSTS.includes(url.host)
    return allowed ? route.continue() : route.abort()
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#hue-circle').waitFor({ state: 'visible' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => Array.from(document.images).every(img => img.complete))
  await settle(page)
}

// Waits for one-shot animations (fork rotation, butterfly) to end, then stops the
// looping ones (the "animation" preview) at a fixed point so every capture matches.
//
// Supported, in this order:
// 1. window.__visualFreeze(): the hook the Nuxt 4 app exposes under automation
//    (app/plugins/visual-freeze.client.js). It ends running one-shot
//    animations, stops looping ones at their first frame, and resolves when
//    the page is still.
// 2. The old Nuxt 2 site: Vue 2 + vue-animejs (anime.js 2.x), through $anime.
// 3. Otherwise: wait a fixed time and let toHaveScreenshot's stability check decide.
export async function settle(page) {
  const how = await page.evaluate(async () => {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

    if (typeof window.__visualFreeze === 'function') {
      await window.__visualFreeze()
      return 'hook'
    }

    const findAnime = () => {
      const els = [document.getElementById('__nuxt'), ...document.querySelectorAll('div')]
      for (const el of els) {
        const vm = el && el.__vue__
        if (vm && vm.$anime && Array.isArray(vm.$anime.running)) return vm.$anime
      }
      return null
    }
    const anime = findAnime()
    if (!anime) {
      await sleep(7000)
      return 'wait'
    }

    // Quiet = only looping animations left, for 400 ms in a row.
    const deadline = Date.now() + 20000
    let quietSince = null
    while (Date.now() < deadline) {
      const busy = anime.running.some(a => a.loop !== true)
      if (busy) {
        quietSince = null
      } else {
        if (quietSince === null) quietSince = Date.now()
        if (Date.now() - quietSince >= 400) break
      }
      await sleep(100)
    }
    for (const a of anime.running.slice()) {
      a.pause()
      a.seek(0)
    }
    return 'anime'
  })
  // Keep hover effects (bouncing tone buttons, link colours) out of the picture.
  await page.mouse.move(0, 0)
  return how
}

// Clicks the middle of one hue segment on the hue circle.
export async function selectHue(page, hue) {
  const index = HUES.indexOf(hue)
  if (index < 0) throw new Error(`Unknown hue: ${hue}`)
  const cover = page.locator('#cover')
  const box = await cover.boundingBox()
  const cx = box.width / 2
  const cy = box.height / 2
  const r = Math.min(cx, cy)
  // Segments start at 255 degrees and go clockwise, 30 degrees each (HueCircle.vue).
  const deg = (255 + 30 * index + 15) * (Math.PI / 180)
  await cover.click({
    position: { x: cx + 0.75 * r * Math.cos(deg), y: cy + 0.75 * r * Math.sin(deg) }
  })
  await settle(page)
}

// Clicks a tone button (v, b, s, dp, lt, sf, d, dk, p, ltg, g, dkg).
export async function selectTone(page, tone) {
  await page.locator(`.t-is-${tone} .tone-button`).click()
  await settle(page)
}

// Picks a color scheme technique with the radio buttons above the previews.
export async function selectTechnique(page, value) {
  await page.locator(`label[for="cs--${value}"]`).click()
  await settle(page)
}
