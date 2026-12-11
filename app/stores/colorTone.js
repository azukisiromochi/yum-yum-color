import { defineStore } from 'pinia'
import { COLOR_CODES, HUES } from '#shared/pccs'

// PCCS colours (tone -> hue -> HEX) and hue order. Defined in shared/pccs.js,
// which also generates the colour CSS classes.
const colorMaps = COLOR_CODES

export { HUES }

// The hue `steps` places away on the hue circle (clockwise for positive steps).
const hueAt = (hue, steps) => HUES[(((HUES.indexOf(hue) + steps) % 12) + 12) % 12]

export const useColorToneStore = defineStore('colorTone', {
  state: () => ({
    selectColor: 'Y',
    tone: 'v'
  }),
  getters: {
    colors: state => colorMaps[state.tone],
    degree: state => HUES.indexOf(state.selectColor) * 30,
    dyad: state => hueAt(state.selectColor, 6),
    triad: state => [hueAt(state.selectColor, 4), hueAt(state.selectColor, 8)],
    splitComplementary: state => [hueAt(state.selectColor, 5), hueAt(state.selectColor, 7)],
    analogous: state => [hueAt(state.selectColor, -1), hueAt(state.selectColor, 1)],
    tetrad: state => [
      hueAt(state.selectColor, 3),
      hueAt(state.selectColor, 6),
      hueAt(state.selectColor, 9)
    ]
  },
  actions: {
    change(tone) {
      this.tone = colorMaps[tone] ? tone : 'v'
    },
    select(color) {
      this.selectColor = HUES.includes(color) ? color : 'Y'
    }
  }
})
