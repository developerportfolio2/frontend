import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { EASE_OUT } from '../../utils/motion'

export default function CountUp({ to, duration = 1.6, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (reduce) {
      el.textContent = `${to}${suffix}`
      return
    }
    if (!inView) return

    const controls = animate(0, to, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduce, to, duration, suffix])

  return <span ref={ref}>{`0${suffix}`}</span>
}