import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadLinksPreset } from '@tsparticles/preset-links'
import { useTheme } from '../../context/ThemeContext'

const orbs = [
  { pos: 'left-[-10%] top-[-10%] h-[28rem] w-[28rem]', color: '16 185 129', x: [0, 60, 0], y: [0, 40, 0], duration: 18 },
  { pos: 'right-[-8%] top-[20%] h-[26rem] w-[26rem]', color: '6 182 212', x: [0, -50, 0], y: [0, 60, 0], duration: 22 },
  { pos: 'bottom-[-15%] left-[30%] h-[24rem] w-[24rem]', color: '99 102 241', x: [0, 40, 0], y: [0, -50, 0], duration: 26 },
]

// Load the engine once, even if React mounts the component twice.
let enginePromise
function initEngine() {
  enginePromise ??= initParticlesEngine(async (engine) => {
    await loadLinksPreset(engine)
  })
  return enginePromise
}

export default function AnimatedBackground() {
  const reduce = useReducedMotion()
  const { theme } = useTheme()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (reduce) return
    let alive = true
    initEngine().then(() => alive && setReady(true))
    return () => {
      alive = false
    }
  }, [reduce])

  const options = useMemo(() => {
    const small = window.matchMedia('(max-width: 767px)').matches
    const touch = window.matchMedia('(hover: none)').matches
    const color = theme === 'dark' ? '#38bdf8' : '#0369a1'

    return {
      preset: 'links',
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      pauseOnOutsideViewport: true,
      particles: {
        color: { value: color },
        links: { color: color, distance: 140, opacity: 0.35, width: 1 },
        number: { value: small ? 35 : 70, density: { enable: true } },
        move: { speed: 0.9 },
        opacity: { value: 0.7 },
        size: { value: { min: 1, max: 3 } },
      },
      interactivity: {
        events: {
          onHover: { enable: !touch },
          onClick: { enable: false },
        },
      },
    }
  }, [theme])

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full opacity-40 will-change-transform dark:opacity-60 ${orb.pos}`}
          style={{ background: `radial-gradient(circle, rgb(${orb.color} / 0.55), transparent 65%)` }}
          animate={reduce ? undefined : { x: orb.x, y: orb.y }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {ready && !reduce && (
        <Particles id="hero-particles" className="absolute inset-0 h-full w-full" options={options} />
      )}
    </div>
  )
}