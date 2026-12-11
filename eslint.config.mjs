// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  ignores: ['visual/**']
}).override('nuxt/vue/rules', {
  rules: {
    // Kept as in the Nuxt 2 app; the redesign can revisit naming.
    'vue/multi-word-component-names': 'off'
  }
})
