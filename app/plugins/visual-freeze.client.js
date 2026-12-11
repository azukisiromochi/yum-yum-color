import anime from 'animejs'

// Hook for the visual tests in visual/ (Playwright). Only defined when a
// browser is driven by automation (navigator.webdriver), never for visitors.
//
// window.__visualFreeze() waits until the one-shot animations (fork rotation,
// butterfly) have ended, then stops the looping preview animations at their
// first frame, so every screenshot shows the same picture.
export default defineNuxtPlugin(() => {
  if (!navigator.webdriver) return

  window.__visualFreeze = async () => {
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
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
  }
})
