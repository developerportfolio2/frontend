import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import useFetch from '../../hooks/useFetch'
import { getProjects } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'
import SectionHeading from '../../components/common/SectionHeading'
import ProjectCard from '../../components/common/ProjectCard'
import Seo from '../../components/common/Seo'

export default function Projects() {
  const { data: projects, loading, error } = useFetch((signal) => getProjects({ per_page: 50 }, signal), [])
  const [category, setCategory] = useState('All')

  const categories = useMemo(
    () => ['All', ...new Set((projects ?? []).map((p) => p.category).filter(Boolean))],
    [projects],
  )

  if (loading) return <PageLoader />
  if (error) return <ErrorMessage />

  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category)

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Seo title="Projects | Developer Portfolio" description="Web applications and projects I have built with Laravel, Spring Boot, Django and React." />
      <SectionHeading eyebrow="Work" title="All Projects" description="Things I've built, from backend systems to full-stack apps." />

      {categories.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-slate-300 hover:border-emerald-500 dark:border-white/15'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}