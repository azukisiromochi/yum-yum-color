import { computed } from 'vue'
import { useColorToneStore } from '~/stores/colorTone'

// Colours of one colour scheme technique for the selected hue and tone.
// `technique` is a store getter: dyad, triad, splitComplementary, analogous or tetrad.
//
// cIs[i] / code[i]: CSS class and colour code of the i-th colour (0 = selected hue).
// colorCodes / colorClasses: the four colour roles (bc = base, c2, c3, c4) used
// by the typography and picture previews, as HEX codes and as c-is-* classes.
// A technique with fewer colours repeats c2.
export function useColorScheme(technique) {
  const store = useColorToneStore()

  const hues = computed(() => [store.selectColor].concat(store[technique]))
  const cIs = computed(() => hues.value.map(hue => 'c-is-' + hue))
  const code = computed(() => hues.value.map(hue => store.colors[hue]))
  const tIsX = computed(() => 't-is-' + store.tone)
  const colorCodes = computed(() => {
    const c = code.value
    return { bc: c[0], c2: c[1], c3: c[2] ?? c[1], c4: c[3] ?? c[1] }
  })

  const colorClasses = computed(() => {
    const c = cIs.value
    return { bc: c[0], c2: c[1], c3: c[2] ?? c[1], c4: c[3] ?? c[1] }
  })

  return { cIs, code, tIsX, colorCodes, colorClasses }
}
