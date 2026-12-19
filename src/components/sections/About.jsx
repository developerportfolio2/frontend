import { MapPin } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../animations/Reveal'
import SpotlightCard from '../animations/SpotlightCard'
import CountUp from '../animations/CountUp'
import useFetch from '../../hooks/useFetch'
import { getProjects, getSkills } from '../../services/portfolioService'

export default function About({ profile }) {
  const { data: counts } = useFetch(async (signal) => {
    const [categories, projects] = await Promise.all([getSkills(signal), getProjects({ per_page: 50 }, signal)])
    return {
      skills: categories.reduce((total, c) => total + c.skills.length, 0),
      projects: projects.length,
    }
  }, [])

  const paragraphs = (profile.bio ?? '').split(/\n{2,}/).filter(Boolean)

  const stats = counts
    ? [
        { label: 'Projects', value: counts.projects },
        { label: 'Technologies', value: counts.skills },
        profile.years_experience != null && { label: 'Years of experience', value: profile.years_experience },
      ].filter(Boolean)
    : []

  return (
    <Section id="about">
      <SectionHeading eyebrow="About me" title="Who I am" />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-slate-600 dark:text-slate-300">
          {paragraphs.map((text, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="leading-relaxed">{text}</p>
            </Reveal>
          ))}

          {profile.career_objective && (
            <Reveal>
              <SpotlightCard className="glass rounded-2xl p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-emerald-500">Career objective</p>
                <p className="mt-2">{profile.career_objective}</p>
              </SpotlightCard>
            </Reveal>
          )}

          {profile.location && (
            <Reveal>
              <p className="inline-flex items-center gap-2 text-sm text-slate-500">
                <MapPin size={16} className="text-emerald-500" /> {profile.location}
              </p>
            </Reveal>
          )}
        </div>

        {stats.length > 0 && (
          <Stagger className="grid grid-cols-2 gap-4 self-start">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <SpotlightCard className="glass rounded-2xl p-6 text-center">
                  <p className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-4xl font-bold text-transparent">
                    <CountUp to={stat.value} />
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </Section>
  )
}