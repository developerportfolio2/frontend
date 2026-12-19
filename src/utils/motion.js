export const EASE_OUT = [0.22, 1, 0.36, 1]

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

export const wordsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
}

export const wordReveal = {
  hidden: { y: '110%' },
  show: { y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
}