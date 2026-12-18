import { Link, useParams } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getProject } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function ProjectDetails() {
  const { slug } = useParams()
  const { data: project, loading, error } = useFetch((signal) => getProject(slug, signal), [slug])

  if (loading) return <PageLoader />
  if (error) {
    return <ErrorMessage message={error.response?.status === 404 ? 'Project not found.' : undefined} />
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link to="/projects" className="text-sm text-emerald-500 hover:underline">
        ← All projects
      </Link>
      <h1 className="mt-4 text-4xl font-bold">{project.title}</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-300">{project.description}</p>

      {project.key_features.length > 0 && (
        <ul className="mt-6 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-300">
          {project.key_features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}

      <div className="mt-8 flex gap-4">
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:underline">
            GitHub
          </a>
        )}
        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:underline">
            Live demo
          </a>
        )}
      </div>
    </article>
  )
}