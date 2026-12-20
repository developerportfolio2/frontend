import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-32 text-center">
      <Seo title="Page not found | Developer Portfolio" noindex />
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">This page doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block text-emerald-500 hover:underline">
        Back to home
      </Link>
    </section>
  )
}