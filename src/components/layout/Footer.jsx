import useFetch from '../../hooks/useFetch'
import { getSocialLinks } from '../../services/portfolioService'

export default function Footer() {
  const { data: links } = useFetch(getSocialLinks, [])

  return (
    <footer className="border-t border-slate-200/60 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Developer Portfolio</p>
        <ul className="flex gap-4">
          {(links ?? []).map((l) => (
            <li key={l.platform}>
              <a
                href={l.url}
                target={l.url.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="hover:text-emerald-500"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}