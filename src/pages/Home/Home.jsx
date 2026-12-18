import { Link } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getProfile } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'

export default function Home() {
  const { data: profile, loading, error } = useFetch(getProfile, [])

  if (loading) return <PageLoader />
  if (error) return <ErrorMessage />

  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <p className="text-emerald-500">Hello, I'm</p>
      <h1 className="mt-2 text-4xl font-bold sm:text-6xl">{profile.full_name}</h1>
      <p className="mt-3 text-xl text-slate-600 dark:text-slate-300">{profile.title}</p>
      {profile.short_intro && <p className="mt-6 max-w-2xl text-slate-600 dark:text-slate-400">{profile.short_intro}</p>}
      <Link
        to="/projects"
        className="mt-8 inline-block rounded-lg bg-emerald-500 px-6 py-3 font-medium text-white hover:bg-emerald-600"
      >
        View Projects
      </Link>
    </section>
  )
}