import { computed } from 'vue'

// Pictures for the picture-frame preview.
export const FRAME_MOTIFS = ['original', 'wreath', 'woman']

// Which picture the frame shows. It is picked at random when the page opens
// and stays the same while you switch techniques, so the schemes can be
// compared on the same picture. Under automation it is always the original,
// so the visual tests stay stable.
export function useFrameMotif() {
  const index = useState('frame-motif', () =>
    typeof navigator !== 'undefined' && !navigator.webdriver
      ? Math.floor(Math.random() * FRAME_MOTIFS.length)
      : 0
  )
  const motif = computed(() => FRAME_MOTIFS[index.value % FRAME_MOTIFS.length])
  return { motif }
}
