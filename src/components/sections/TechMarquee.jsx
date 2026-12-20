import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import SkillIcon from '../common/SkillIcon'
import useFetch from '../../hooks/useFetch'
import { getSkills } from '../../services/portfolioService'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function Row({ skills, hidden = false }) {
  return (
    <ul className={`flex shrink-0 ${hidden ? 'motion-reduce:hidden' : 'motion-reduce:flex-wrap motion-reduce:justify-center'}`} aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <li
          key={skill.id}
          className="glass mr-4 flex items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium motion-reduce:mb-3"
        >
          <SkillIcon icon={skill.icon} name={skill.name} />
          {skill.name}
        </li>
      ))}
    </ul>
  )
}

export default function TechMarquee() {
  const { data: categories } = useFetch(getSkills, [])
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const skills = (categories ?? []).flatMap((c) => c.skills)

  useGSAP(
    () => {
      if (!skills.length) return
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const loop = gsap.to(trackRef.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })

        let direction = 1
        let boost = 0

        ScrollTrigger.create({
          trigger: rootRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
          onUpdate: (self) => {
            direction = self.direction
            boost = Math.min(Math.abs(self.getVelocity()) / 250, 7)
          },
        })

        // Scrolling speeds the marquee up, and it eases back to a calm pace.
        const tick = () => {
          boost *= 0.94
          loop.timeScale(direction * (1 + boost))
        }
        gsap.ticker.add(tick)

        return () => gsap.ticker.remove(tick)
      })
    },
    { scope: rootRef, dependencies: [skills.length] },
  )

  if (!skills.length) return null

  return (
    <section
      ref={rootRef}
      aria-label="Technologies I work with"
      className="marquee-mask overflow-hidden border-y border-slate-200/60 py-6 dark:border-white/10"
    >
      <div ref={trackRef} className="flex w-max">
        <Row skills={skills} />
        <Row skills={skills} hidden />
      </div>
    </section>
  )
}