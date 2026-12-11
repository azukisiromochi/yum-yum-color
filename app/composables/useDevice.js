import isMobile from 'ismobilejs'

// Same checks as before (ismobilejs, user agent only). #54 replaces this.
let device

export function useDevice() {
  if (!device) {
    const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent
    const result = isMobile(ua)
    device = { isMobile: result.any, isTablet: result.tablet }
  }
  return device
}
