// Google Analytics 4 (gtag.js). Loads only when a measurement ID is set,
// which netlify.toml does for production deploys only, so deploy previews,
// CI and local development send nothing.
//
// Page views: gtag sends the first one. Later in-app navigations are counted
// by GA4's enhanced measurement ("page changes based on browser history
// events", on by default), so no router hook is needed here.
export default defineNuxtPlugin(() => {
  const id = useRuntimeConfig().public.gaId
  if (!id) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)

  useHead({
    script: [
      {
        src: `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`,
        async: true
      }
    ]
  })
})
