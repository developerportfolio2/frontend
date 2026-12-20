import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import useFetch from '../../hooks/useFetch'
import { getProject } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'
import { Reveal, Stagger, StaggerItem } from '../../components/animations/Reveal'
import Magnetic from '../../components/animations/Magnetic'
import { EASE_OUT } from '../../utils/motion'
import Seo from '../../components/common/Seo'

export default function ProjectDetails() {
  const { slug } = useParams()
  const { data: project, loading, error } = useFetch((signal) => getProject(slug, signal), [slug])

  if (loading) return <PageLoader />
  if (error) {
    return <ErrorMessage message={error.response?.status === 404 ? 'Project not found.' : undefined} />
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Seo
        title={`${project.title} | Developer Portfolio`}
        description={project.summary}
        image={project.thumbnail_url}
        type="article"
      />

      <Link to="/projects" className="inline-flex items-center gap-1 text-sm text-emerald-500 hover:underline">
        <ArrowLeft size={16} /> All projects
      </Link>

      {project.category && (
        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-emerald-500">{project.category}</p>
      )}
      <h1 className="mt-1 text-4xl font-bold">{project.title}</h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{project.summary}</p>

      {project.thumbnail_url && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10"
        >
          <img src={project.thumbnail_url} alt={`${project.title} screenshot`} width={1280} height={720} className="w-full" />
        </motion.div>
      )}

      <Reveal>
        <p className="mt-8 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
      </Reveal>

      {project.key_features.length > 0 && (
        <Reveal className="mt-10">
          <h2 className="text-xl font-semibold">Key features</h2>
          <Stagger as="ul" className="mt-4 space-y-2">
            {project.key_features.map((feature) => (
              <StaggerItem as="li" key={feature} className="flex gap-3 text-slate-600 dark:text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                {feature}
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      )}

      {project.technologies?.length > 0 && (
        <Reveal className="mt-10">
          <h2 className="text-xl font-semibold">Tech stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-600 dark:text-emerald-400">
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <div className="mt-10 flex flex-wrap gap-4">
        {project.github_url && (
          <Magnetic>
            <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 font-medium hover:border-emerald-500 hover:text-emerald-500 dark:border-white/20">
              GitHub repository <ExternalLink size={16} />
            </a>
          </Magnetic>
        )}
        {project.live_url && (
          <Magnetic>
            <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-medium text-white hover:bg-emerald-600">
              Live demo <ExternalLink size={16} />
            </a>
          </Magnetic>
        )}
      </div>
    </article>
  )
}