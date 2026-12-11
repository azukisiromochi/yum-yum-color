// A small stand-in for vue-toasted (Vue 2 only): the same look and position
// ("outline" and "bubble" themes, top center), without the dependency.
// Styles are adapted from vue-toasted 1.1.26 (MIT) in assets/main.scss.

const DURATION = 2000
const ANIMATION_MS = 300

function container() {
  let el = document.querySelector('.toasted-container.top-center')
  if (!el) {
    el = document.createElement('div')
    el.className = 'toasted-container top-center'
    document.body.appendChild(el)
  }
  return el
}

export function showToast(message, { theme = 'outline', duration = DURATION } = {}) {
  const toast = document.createElement('div')
  toast.className = `toasted ${theme}`
  toast.textContent = message
  container().appendChild(toast)

  toast.animate(
    [
      { opacity: 0, transform: 'translateY(0)' },
      { opacity: 1, transform: 'translateY(-35px)' }
    ],
    { duration: ANIMATION_MS, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)', fill: 'forwards' }
  )

  setTimeout(() => {
    const out = toast.animate(
      [
        { opacity: 1, marginTop: getComputedStyle(toast).marginTop },
        { opacity: 0, marginTop: '-40px' }
      ],
      { duration: ANIMATION_MS, easing: 'cubic-bezier(0.19, 1, 0.22, 1)', fill: 'forwards' }
    )
    out.onfinish = () => toast.remove()
  }, duration)
}
