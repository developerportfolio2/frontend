let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

const NAV_OFFSET = -64

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return false

  if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.2 })
  else el.scrollIntoView({ behavior: 'smooth' })
  return true
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}