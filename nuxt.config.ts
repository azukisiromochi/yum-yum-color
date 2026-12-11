import pkg from './package.json'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  // The site has always been a client-only single page app (Nuxt 2 mode: 'spa').
  // `nuxt generate` writes static files to .output/public for Netlify.
  ssr: false,

  modules: ['@pinia/nuxt', '@vite-pwa/nuxt', '@nuxt/eslint'],

  // Components are imported explicitly, as before. Auto-registration would also
  // clash with HTML elements (<picture>) for Picture.vue.
  components: false,

  app: {
    head: {
      title: 'yum-yum COLOR',
      // Same as the Nuxt 2 site (set by @nuxtjs/pwa). The page text is English.
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: pkg.description },
        { name: 'theme-color', content: '#fff' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'yum-yum COLOR' },
        { property: 'og:description', content: pkg.description }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/icon.png' }
      ]
    }
  },

  // Vue 2 kept a space between elements on separate lines; Vue 3 drops it by
  // default. Keep it, so inline elements (the technique radio labels) are
  // spaced as before.
  vue: {
    compilerOptions: {
      whitespace: 'preserve'
    }
  },

  css: ['~/assets/main.scss', '~/assets/toast.css'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bulma 0.8 (kept until #53) uses Sass features that Dart Sass now
          // warns about. They still compile the same way; hide the noise.
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'slash-div', 'color-functions', 'if-function']
        }
      }
    }
  },

  // PWA: same manifest as before. The service worker keeps the old file name
  // (/sw.js), so browsers that installed the Nuxt 2 worker update to this one.
  pwa: {
    registerType: 'autoUpdate',
    filename: 'sw.js',
    manifest: {
      name: 'yum-yum COLOR',
      short_name: 'yum-yum COLOR',
      description: pkg.description,
      lang: 'ja',
      // Unchanged, so installed copies keep the same app identity.
      start_url: '/?standalone=true',
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#fff',
      icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' }]
    },
    generateSW: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,jpeg,ico,svg}'],
      cleanupOutdatedCaches: true
    },
    client: {
      installPrompt: false
    }
  },

  eslint: {
    config: {
      stylistic: false
    }
  }
})
