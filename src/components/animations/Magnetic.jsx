import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useFullMotion } from '../../context/MotionTierContext'

export default function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null)
    const reduce = !useFullMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.2 })
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.2 })

  if (reduce) return <span className="inline-block">{children}</span>

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileTap={{ scale: 0.96 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}