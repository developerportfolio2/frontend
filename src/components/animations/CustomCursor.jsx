import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMotionTier } from '../../context/MotionTierContext'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]'

export default function CustomCursor() {
  const tier = useMotionTier()
  const [hasMouse] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 450, damping: 38, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 450, damping: 38, mass: 0.4 })

  useEffect(() => {
    if (tier !== 'full' || !hasMouse) return

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const over = (e) => setHovering(!!e.target.closest?.(INTERACTIVE))
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [tier, hasMouse, x, y])

  if (tier !== 'full' || !hasMouse) return null

  return (
    <>
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/70"
          style={{ width: 36, height: 36 }}
          animate={{
            scale: pressed ? 0.8 : hovering ? 1.7 : 1,
            opacity: visible ? 1 : 0,
            backgroundColor: hovering ? 'rgba(16,185,129,0.15)' : 'rgba(16,185,129,0)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        />
      </motion.div>

      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x, y }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500"
          style={{ width: 6, height: 6 }}
          animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0 : 1 }}
        />
      </motion.div>
    </>
  )
}