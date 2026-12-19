import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Briefcase, GraduationCap } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { Reveal } from '../animations/Reveal'
import useFetch from '../../hooks/useFetch'
import { getEducations, getExperiences } from '../../services/portfolioService'
import { formatRange, humanize } from '../../utils/dates'

function Timeline({ children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <div ref={ref} className="relative pl-8">
      <div className="absolute bottom-0 left-[7px] top-2 w-px bg-slate-200 dark:bg-white/10" aria-hidden="true" />
      <motion.div
        style={{ scaleY }}
        className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-emerald-500"
        aria-hidden="true"
      />
      <ol className="space-y-10">{children}</ol>
    </div>
  )
}

function TimelineItem({ children }) {
  return (
    <Reveal as="li" y={20} className="relative">
      <span
        className="absolute -left-8 top-1.5 h-4 w-4 rounded-full border-2 border-emerald-500 bg-white dark:bg-slate-950"
        aria-hidden="true"
      />
      {children}
    </Reveal>
  )
}

function BulletList({ items }) {
  if (!items?.length) return null
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 marker:text-emerald-500 dark:text-slate-400">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function Journey() {
  const { data } = useFetch(async (signal) => {
    const [experiences, educations] = await Promise.all([getExperiences(signal), getEducations(signal)])
    return { experiences, educations }
  }, [])

  if (!data || (data.experiences.length === 0 && data.educations.length === 0)) return null

  const { experiences, educations } = data
  const both = experiences.length > 0 && educations.length > 0

  return (
    <Section id="journey" alt>
      <SectionHeading eyebrow="Journey" title="Experience & Education" />

      <div className={`mt-12 grid gap-16 ${both ? 'lg:grid-cols-2' : 'max-w-2xl'}`}>
        {experiences.length > 0 && (
          <div>
            <h3 className="mb-8 flex items-center gap-2 text-xl font-semibold">
              <Briefcase size={20} className="text-emerald-500" /> Experience
            </h3>
            <Timeline>
              {experiences.map((exp) => (
                <TimelineItem key={exp.id}>
                  <p className="text-sm text-emerald-500">{formatRange(exp.start_date, exp.end_date, exp.is_current)}</p>
                  <h4 className="mt-1 text-lg font-semibold">{exp.position}</h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    {exp.company} · {humanize(exp.employment_type)}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  <BulletList items={exp.responsibilities} />
                  {exp.achievements.length > 0 && (
                    <>
                      <p className="mt-4 text-sm font-semibold">Achievements</p>
                      <BulletList items={exp.achievements} />
                    </>
                  )}
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        )}

        {educations.length > 0 && (
          <div>
            <h3 className="mb-8 flex items-center gap-2 text-xl font-semibold">
              <GraduationCap size={20} className="text-emerald-500" /> Education
            </h3>
            <Timeline>
              {educations.map((edu) => (
                <TimelineItem key={edu.id}>
                  <p className="text-sm text-emerald-500">{formatRange(edu.start_date, edu.end_date, edu.is_current)}</p>
                  <h4 className="mt-1 text-lg font-semibold">
                    {edu.degree}
                    {edu.major ? `, ${edu.major}` : ''}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">{edu.institution}</p>
                  {edu.description && <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{edu.description}</p>}
                  {edu.coursework.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <li key={course} className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-600 dark:text-emerald-400">
                          {course}
                        </li>
                      ))}
                    </ul>
                  )}
                </TimelineItem>
              ))}
            </Timeline>
          </div>
        )}
      </div>
    </Section>
  )
}