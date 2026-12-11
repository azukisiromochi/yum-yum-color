import { computed } from 'vue'

// Motifs for the picture-frame preview, in the order they take turns.
export const FRAME_MOTIFS = ['original', 'dishes', 'sweets']

// Which motif the picture frame shows. It starts on a random one when the page
// opens (on the original under automation, so the visual tests stay stable)
// and moves to the next one each time next() is called.
export function useFrameMotif() {
  const index = useState('frame-motif', () =>
    typeof navigator !== 'undefined' && !navigator.webdriver
      ? Math.floor(Math.random() * FRAME_MOTIFS.length)
      : 0
  )
  const motif = computed(() => FRAME_MOTIFS[index.value % FRAME_MOTIFS.length])
  const next = () => {
    index.value = (index.value + 1) % FRAME_MOTIFS.length
  }
  return { motif, next }
}
