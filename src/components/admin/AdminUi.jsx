import { ChevronLeft, ChevronRight } from 'lucide-react'
import PageLoader from '../common/PageLoader'
import { btnGhost } from './FormFields'
import { getErrorMessage } from '../../utils/adminForm'

export function Spinner() {
  return (
    <span
      className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
      aria-hidden="true"
    />
  )
}

export function PageHeader({ title, description, action }) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <title>{`${title} | Admin`}</title>
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Card({ title, description, className = '', children }) {
  return (
    <section className={`glass rounded-2xl p-6 ${className}`}>
      {title && <h2 className="text-lg font-semibold">{title}</h2>}
      {description && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>}
      <div className={title ? 'mt-5' : ''}>{children}</div>
    </section>
  )
}

export function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="glass rounded-2xl p-10 text-center">
      {Icon && <Icon className="mx-auto text-emerald-500" size={32} />}
      <p className="mt-3 font-semibold">{title}</p>
      {text && <p className="mt-1 text-sm text-slate-500">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Badge({ tone = 'gray', children }) {
  const tones = {
    gray: 'bg-slate-500/10 text-slate-600 dark:text-slate-300',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  }
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
}

export function QueryBoundary({ query, children }) {
  if (query.loading && query.data === null) return <PageLoader />

  if (query.error && query.data === null) {
    return (
      <div className="glass rounded-2xl p-8 text-center" role="alert">
        <p className="text-red-500">{getErrorMessage(query.error, 'Could not load this page.')}</p>
        <button type="button" onClick={query.reload} className={`${btnGhost} mt-4`}>
          Try again
        </button>
      </div>
    )
  }

  return children
}

export function Pagination({ page, lastPage, onChange }) {
  if (!lastPage || lastPage <= 1) return null

  return (
    <nav className="mt-6 flex items-center justify-center gap-3" aria-label="Pagination">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className={btnGhost}>
        <ChevronLeft size={16} /> Previous
      </button>
      <span className="text-sm text-slate-500">
        Page {page} of {lastPage}
      </span>
      <button type="button" disabled={page >= lastPage} onClick={() => onChange(page + 1)} className={btnGhost}>
        Next <ChevronRight size={16} />
      </button>
    </nav>
  )
}