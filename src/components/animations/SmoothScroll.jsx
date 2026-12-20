import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMotionTier } from '../../context/MotionTierContext'
import { setLenis } from '../../utils/smoothScroll'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  const tier = useMotionTier()

  // Content loads lazily and changes page height, so re-measure scroll triggers.
  useEffect(() => {
    let timer
    const observer = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(() => ScrollTrigger.refresh(), 250)
    })
    observer.observe(document.body)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  // Smooth scrolling is desktop-only: touch devices keep native momentum scrolling.
  useEffect(() => {
    if (tier !== 'full') return

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      setLenis(null)
    }
  }, [tier])

  return null
}