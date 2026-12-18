import { Link } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getProjects } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function Projects() {
  const { data: projects, loading, error } = useFetch((signal) => getProjects({}, signal), [])

  if (loading) return <PageLoader />
  if (error) return <ErrorMessage />

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold">Projects</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Link
            key={p.id}
            to={`/projects/${p.slug}`}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5"
          >
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <li key={t} className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-600 dark:text-emerald-400">
                  {t}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </section>
  )
}