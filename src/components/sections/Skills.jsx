import { motion } from 'motion/react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import SkillIcon from '../common/SkillIcon'
import { Stagger, StaggerItem } from '../animations/Reveal'
import SpotlightCard from '../animations/SpotlightCard'
import useFetch from '../../hooks/useFetch'
import { getSkills } from '../../services/portfolioService'

const LEVELS = { learning: 1, intermediate: 2, advanced: 3 }

function LevelDots({ level }) {
  const filled = LEVELS[level]
  if (!filled) return null

  return (
    <span className="mt-1 flex gap-1" title={level}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-1 w-4 rounded-full ${n <= filled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-white/15'}`} />
      ))}
      <span className="sr-only">{level}</span>
    </span>
  )
}

export default function Skills() {
  const { data: categories } = useFetch(getSkills, [])
  const visible = (categories ?? []).filter((c) => c.skills.length > 0)

  if (visible.length === 0) return null

  return (
    <Section id="skills" alt>
      <SectionHeading eyebrow="Toolbox" title="Technical Skills" description="The languages, frameworks and tools I work with." />

      <Stagger className="mt-12 grid gap-6 md:grid-cols-2">
        {visible.map((category) => (
          <StaggerItem key={category.id} className="h-full">
            <SpotlightCard className="glass h-full rounded-2xl p-6">
              <h3 className="text-lg font-semibold">{category.name}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <motion.li
                    key={skill.id}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white/50 p-3 dark:border-white/10 dark:bg-white/5"
                  >
                    <SkillIcon icon={skill.icon} name={skill.name} />
                    <span className="flex flex-col text-sm font-medium">
                      {skill.name}
                      <LevelDots level={skill.level} />
                    </span>
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}