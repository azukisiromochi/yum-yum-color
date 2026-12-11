// PCCS colours used by yum-yum COLOR: the one place they are defined.
//
// Read by the app (stores/colorTone.js, through #shared/pccs) and at build
// time by modules/pccs-colors.js, which turns them into the .t-is-* / .c-is-*
// CSS classes. Change a colour here and both follow.

// The 12 hues in hue-circle order. HUES[i] sits at i * 30 degrees from Y.
export const HUES = ['Y', 'YG', 'G', 'GB', 'gB', 'B', 'V', 'P', 'RP', 'R', 'rO', 'yO']

// The 12 tones. Tone buttons and the CSS use these names (.t-is-<tone>).
export const TONES = ['v', 'b', 's', 'dp', 'lt', 'sf', 'd', 'dk', 'p', 'ltg', 'g', 'dkg']

// Text colour drawn on a colour: 'light' (white) or 'dark' (dark grey).
export const TEXT_COLORS = {
  light: 'hsl(0, 0%, 100%)',
  dark: 'hsl(0, 0%, 29%)'
}

// tone -> hue -> colour.
//   color:       the colour itself (HEX), shown and copied by the app
//   gradientTop: top of the soft gradient on the tone buttons (bottom is `color`)
//   text:        text colour on this colour, a key of TEXT_COLORS
export const PCCS_COLORS = {
  v: {
    Y: { color: '#eec900', gradientTop: '#ffd700', text: 'dark' },
    YG: { color: '#a8bb00', gradientTop: '#b7cc00', text: 'dark' },
    G: { color: '#00a15a', gradientTop: '#00cc72', text: 'light' },
    GB: { color: '#00857f', gradientTop: '#009992', text: 'light' },
    gB: { color: '#00709b', gradientTop: '#0093cc', text: 'light' },
    B: { color: '#005ba5', gradientTop: '#0071cc', text: 'light' },
    V: { color: '#534aa0', gradientTop: '#5a51ae', text: 'light' },
    P: { color: '#81378a', gradientTop: '#883a92', text: 'light' },
    RP: { color: '#ad2e6c', gradientTop: '#c9367e', text: 'light' },
    R: { color: '#d02f48', gradientTop: '#d9596d', text: 'light' },
    rO: { color: '#e95b23', gradientTop: '#ec7546', text: 'light' },
    yO: { color: '#f49d00', gradientTop: '#ffa400', text: 'dark' }
  },
  b: {
    Y: { color: '#fad831', gradientTop: '#fad938', text: 'dark' },
    YG: { color: '#b7c82b', gradientTop: '#c0d22d', text: 'dark' },
    G: { color: '#41b879', gradientTop: '#43bc7c', text: 'light' },
    GB: { color: '#00aa9f', gradientTop: '#00ccbf', text: 'light' },
    gB: { color: '#0098b9', gradientTop: '#00a8cc', text: 'light' },
    B: { color: '#2981c0', gradientTop: '#2d8dd2', text: 'light' },
    V: { color: '#7574bc', gradientTop: '#9998cd', text: 'light' },
    P: { color: '#a165a8', gradientTop: '#af7db5', text: 'light' },
    RP: { color: '#d0678e', gradientTop: '#db8aa8', text: 'light' },
    R: { color: '#ef6c70', gradientTop: '#f07579', text: 'light' },
    rO: { color: '#fa8155', gradientTop: '#fb916a', text: 'light' },
    yO: { color: '#ffad36', gradientTop: '#ffc166', text: 'dark' }
  },
  s: {
    Y: { color: '#debc03', gradientTop: '#fcd503', text: 'dark' },
    YG: { color: '#9cad00', gradientTop: '#b8cc00', text: 'light' },
    G: { color: '#008f56', gradientTop: '#00995c', text: 'light' },
    GB: { color: '#00827c', gradientTop: '#009992', text: 'light' },
    gB: { color: '#006f92', gradientTop: '#007499', text: 'light' },
    B: { color: '#005b9b', gradientTop: '#0078cc', text: 'light' },
    V: { color: '#534c98', gradientTop: '#5d55aa', text: 'light' },
    P: { color: '#7c3d84', gradientTop: '#83408c', text: 'light' },
    RP: { color: '#a33c6a', gradientTop: '#ba4579', text: 'light' },
    R: { color: '#c53f4d', gradientTop: '#d0626e', text: 'light' },
    rO: { color: '#cc572e', gradientTop: '#d0592f', text: 'light' },
    yO: { color: '#e19215', gradientTop: '#e99716', text: 'light' }
  },
  dp: {
    Y: { color: '#b39300', gradientTop: '#cca800', text: 'light' },
    YG: { color: '#748400', gradientTop: '#869900', text: 'light' },
    G: { color: '#007243', gradientTop: '#00995a', text: 'light' },
    GB: { color: '#006664', gradientTop: '#009996', text: 'light' },
    gB: { color: '#005476', gradientTop: '#006d99', text: 'light' },
    B: { color: '#004280', gradientTop: '#004f99', text: 'light' },
    V: { color: '#3e337b', gradientTop: '#493c90', text: 'light' },
    P: { color: '#612469', gradientTop: '#692772', text: 'light' },
    RP: { color: '#861d55', gradientTop: '#a8246a', text: 'light' },
    R: { color: '#a61d39', gradientTop: '#ae1e3c', text: 'light' },
    rO: { color: '#ab3d1d', gradientTop: '#ae3e1e', text: 'light' },
    yO: { color: '#b16c00', gradientTop: '#cc7c00', text: 'light' }
  },
  lt: {
    Y: { color: '#f2d96e', gradientTop: '#f2da73', text: 'dark' },
    YG: { color: '#c7d36d', gradientTop: '#d2dc89', text: 'dark' },
    G: { color: '#85ce9e', gradientTop: '#92d3a8', text: 'dark' },
    GB: { color: '#62c0b5', gradientTop: '#6dc5ba', text: 'dark' },
    gB: { color: '#5bafc4', gradientTop: '#69b6c9', text: 'light' },
    B: { color: '#6c9ac5', gradientTop: '#91b4d4', text: 'light' },
    V: { color: '#9091c3', gradientTop: '#9c9dc9', text: 'light' },
    P: { color: '#b088b5', gradientTop: '#c0a1c4', text: 'light' },
    RP: { color: '#d98ea5', gradientTop: '#e5b3c2', text: 'light' },
    R: { color: '#f19896', gradientTop: '#f3a7a5', text: 'dark' },
    rO: { color: '#ffa787', gradientTop: '#ffb499', text: 'dark' },
    yO: { color: '#ffbe71', gradientTop: '#ffd099', text: 'dark' }
  },
  sf: {
    Y: { color: '#d3bd6c', gradientTop: '#dcca89', text: 'dark' },
    YG: { color: '#adb66b', gradientTop: '#b3bc76', text: 'dark' },
    G: { color: '#76b18a', gradientTop: '#7db590', text: 'light' },
    GB: { color: '#54a39b', gradientTop: '#57a8a0', text: 'light' },
    gB: { color: '#5192a4', gradientTop: '#5498ab', text: 'light' },
    B: { color: '#5d7ea0', gradientTop: '#7e99b4', text: 'light' },
    V: { color: '#7878a0', gradientTop: '#8787ab', text: 'light' },
    P: { color: '#907194', gradientTop: '#a48ba7', text: 'light' },
    RP: { color: '#b4788b', gradientTop: '#b67c8e', text: 'light' },
    R: { color: '#ca8281', gradientTop: '#d29493', text: 'light' },
    rO: { color: '#da927a', gradientTop: '#de9d87', text: 'light' },
    yO: { color: '#dba66b', gradientTop: '#e1b584', text: 'dark' }
  },
  d: {
    Y: { color: '#ab9446', gradientTop: '#b59d4a', text: 'light' },
    YG: { color: '#858f46', gradientTop: '#9fab54', text: 'light' },
    G: { color: '#4f8766', gradientTop: '#5ea17a', text: 'light' },
    GB: { color: '#2a7b76', gradientTop: '#349892', text: 'light' },
    gB: { color: '#246a7d', gradientTop: '#2e869e', text: 'light' },
    B: { color: '#34597d', gradientTop: '#3c6790', text: 'light' },
    V: { color: '#54527c', gradientTop: '#686699', text: 'light' },
    P: { color: '#6c4a71', gradientTop: '#76517b', text: 'light' },
    RP: { color: '#8b4f65', gradientTop: '#a35c76', text: 'light' },
    R: { color: '#a35a5c', gradientTop: '#b67c7d', text: 'light' },
    rO: { color: '#af6954', gradientTop: '#be8574', text: 'light' },
    yO: { color: '#b37f46', gradientTop: '#b78248', text: 'light' }
  },
  dk: {
    Y: { color: '#74601f', gradientTop: '#796420', text: 'light' },
    YG: { color: '#525b20', gradientTop: '#667128', text: 'light' },
    G: { color: '#23523a', gradientTop: '#2e6b4c', text: 'light' },
    GB: { color: '#004746', gradientTop: '#006665', text: 'light' },
    gB: { color: '#004558', gradientTop: '#005066', text: 'light' },
    B: { color: '#123452', gradientTop: '#1c507d', text: 'light' },
    V: { color: '#322d51', gradientTop: '#3d3762', text: 'light' },
    P: { color: '#432848', gradientTop: '#5c3762', text: 'light' },
    RP: { color: '#612d46', gradientTop: '#69304b', text: 'light' },
    R: { color: '#692934', gradientTop: '#6e2b36', text: 'light' },
    rO: { color: '#75362a', gradientTop: '#964536', text: 'light' },
    yO: { color: '#794d1c', gradientTop: '#7c4f1d', text: 'light' }
  },
  p: {
    Y: { color: '#f2e6b8', gradientTop: '#f7f0d4', text: 'dark' },
    YG: { color: '#d8ddad', gradientTop: '#dde1b7', text: 'dark' },
    G: { color: '#aed4b9', gradientTop: '#bcdcc5', text: 'dark' },
    GB: { color: '#a6d4cc', gradientTop: '#baded8', text: 'dark' },
    gB: { color: '#add1da', gradientTop: '#b9d8df', text: 'dark' },
    B: { color: '#afc0d1', gradientTop: '#beccda', text: 'dark' },
    V: { color: '#bbbdd0', gradientTop: '#c3c4d5', text: 'dark' },
    P: { color: '#c8b9c9', gradientTop: '#d2c5d3', text: 'dark' },
    RP: { color: '#dec4ca', gradientTop: '#eddee2', text: 'dark' },
    R: { color: '#e8c2bf', gradientTop: '#f2dbd9', text: 'dark' },
    rO: { color: '#ebc2b5', gradientTop: '#f4ded7', text: 'dark' },
    yO: { color: '#f4d4b0', gradientTop: '#f9e7d2', text: 'dark' }
  },
  ltg: {
    Y: { color: '#c6bea1', gradientTop: '#d8d3c0', text: 'dark' },
    YG: { color: '#bdc1a2', gradientTop: '#d4d6c2', text: 'dark' },
    G: { color: '#9db6a5', gradientTop: '#a7beae', text: 'dark' },
    GB: { color: '#98b6b1', gradientTop: '#a5c0bb', text: 'dark' },
    gB: { color: '#9eb4b9', gradientTop: '#a6babf', text: 'dark' },
    B: { color: '#9ba5af', gradientTop: '#aab3bb', text: 'light' },
    V: { color: '#a2a2af', gradientTop: '#adadb8', text: 'light' },
    P: { color: '#aba0ab', gradientTop: '#b7aeb7', text: 'light' },
    RP: { color: '#bdacb0', gradientTop: '#d2c6c9', text: 'dark' },
    R: { color: '#c0abaa', gradientTop: '#d4c5c4', text: 'dark' },
    rO: { color: '#c1aba5', gradientTop: '#d5c7c3', text: 'dark' },
    yO: { color: '#cebba8', gradientTop: '#daccbe', text: 'dark' }
  },
  g: {
    Y: { color: '#786f57', gradientTop: '#94896b', text: 'light' },
    YG: { color: '#6e725a', gradientTop: '#8a8f71', text: 'light' },
    G: { color: '#53665a', gradientTop: '#5c7063', text: 'light' },
    GB: { color: '#4e6764', gradientTop: '#587471', text: 'light' },
    gB: { color: '#4f656c', gradientTop: '#566e76', text: 'light' },
    B: { color: '#4c5765', gradientTop: '#586474', text: 'light' },
    V: { color: '#565566', gradientTop: '#5e5d6f', text: 'light' },
    P: { color: '#605262', gradientTop: '#6d5d6f', text: 'light' },
    RP: { color: '#725c63', gradientTop: '#8d727b', text: 'light' },
    R: { color: '#745c5c', gradientTop: '#8e7171', text: 'light' },
    rO: { color: '#755c57', gradientTop: '#92736d', text: 'light' },
    yO: { color: '#806c5c', gradientTop: '#947d6b', text: 'light' }
  },
  dkg: {
    Y: { color: '#443e30', gradientTop: '#5a523f', text: 'light' },
    YG: { color: '#3d4033', gradientTop: '#515544', text: 'light' },
    G: { color: '#2a342e', gradientTop: '#2e3832', text: 'light' },
    GB: { color: '#273434', gradientTop: '#2c3a3a', text: 'light' },
    gB: { color: '#273439', gradientTop: '#29373d', text: 'light' },
    B: { color: '#222933', gradientTop: '#29313d', text: 'light' },
    V: { color: '#292734', gradientTop: '#2e2c3a', text: 'light' },
    P: { color: '#302531', gradientTop: '#392c3a', text: 'light' },
    RP: { color: '#3d2e34', gradientTop: '#57424a', text: 'light' },
    R: { color: '#3e2d30', gradientTop: '#594045', text: 'light' },
    rO: { color: '#3f2e2c', gradientTop: '#5a423f', text: 'light' },
    yO: { color: '#4a3c32', gradientTop: '#5b4a3e', text: 'light' }
  }
}

// tone -> hue -> HEX, the shape the app works with.
export const COLOR_CODES = Object.fromEntries(
  TONES.map(tone => [tone, Object.fromEntries(HUES.map(hue => [hue, PCCS_COLORS[tone][hue].color]))])
)
