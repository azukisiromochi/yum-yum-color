import { showToast } from '~/utils/toast'

// Copies a colour code (HEX) to the clipboard and says whether it worked.
// Shared by the five colour scheme components.
export function useCopyColorCode() {
  return async function copyColorCode(colorCode) {
    try {
      await navigator.clipboard.writeText(colorCode)
      showToast('Copied to clipboard !!', { theme: 'outline' })
    } catch {
      showToast('Failed to copy to clipboard...', { theme: 'bubble' })
    }
  }
}
