import { addTemplate, defineNuxtModule } from 'nuxt/kit'
import { HUES, PCCS_COLORS, TEXT_COLORS, TONES } from '../shared/pccs.js'

// Builds the colour classes from the PCCS colour data (shared/pccs.js),
// instead of listing all 12 tones x 12 hues by hand.
//
//   <div class="t-is-v">                       tone: sets --pccs-<hue>* for its children
//     <div class="c-is-R">                     background and text in hue R of that tone
//     <div class="c-is-R to-grd">              the same as a soft top-to-bottom gradient
//
// Each tone class sets three custom properties per hue:
//   --pccs-R (colour), --pccs-R-top (gradient top), --pccs-R-text (text colour).
export function pccsColorsCss() {
  const toneBlocks = TONES.map(tone => {
    const props = HUES.flatMap(hue => {
      const c = PCCS_COLORS[tone][hue]
      return [
        `  --pccs-${hue}: ${c.color};`,
        `  --pccs-${hue}-top: ${c.gradientTop};`,
        `  --pccs-${hue}-text: ${TEXT_COLORS[c.text]};`
      ]
    })
    return `.t-is-${tone} {\n${props.join('\n')}\n}`
  })

  // Scoped to a tone, like the old hand-written `.t-is-v .c-is-R` rules, so
  // the specificity (and which rule wins) stays the same.
  const inTone = `:is(${TONES.map(tone => `.t-is-${tone}`).join(', ')})`
  const hueRules = HUES.map(
    hue => `${inTone} .c-is-${hue} {
  background: var(--pccs-${hue});
  color: var(--pccs-${hue}-text);
}
${inTone} .c-is-${hue}.to-grd {
  background: linear-gradient(var(--pccs-${hue}-top), var(--pccs-${hue}));
}`
  )

  return [
    '/* Generated from shared/pccs.js by modules/pccs-colors.js. Do not edit. */',
    ...toneBlocks,
    ...hueRules
  ].join('\n\n') + '\n'
}

export default defineNuxtModule({
  meta: { name: 'pccs-colors' },
  setup(_options, nuxt) {
    const template = addTemplate({
      filename: 'pccs-colors.css',
      getContents: pccsColorsCss,
      write: true
    })
    nuxt.options.css.push(template.dst)
  }
})
