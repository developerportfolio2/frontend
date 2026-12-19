import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import TiltCard from '../animations/TiltCard'
import SpotlightCard from '../animations/SpotlightCard'

export default function ProjectCard({ project }) {
  const technologies = project.technologies ?? []

  return (
    <TiltCard className="h-full">
      <SpotlightCard className="glass h-full overflow-hidden rounded-2xl transition-colors hover:border-emerald-500/40">
        <div className="aspect-video overflow-hidden bg-slate-200 dark:bg-slate-900">
          {project.thumbnail_url ? (
            <img
              src={project.thumbnail_url}
              alt={`${project.title} screenshot`}
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center bg-linear-to-br from-emerald-500/20 to-cyan-500/20 text-5xl font-bold text-emerald-500/70">
              {project.title.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          {project.category && (
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-500">{project.category}</p>
          )}

          <h3 className="mt-1 text-xl font-semibold">
            <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{project.summary}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {technologies.slice(0, 5).map((tech) => (
              <li key={tech} className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-600 dark:text-emerald-400">
                {tech}
              </li>
            ))}
            {technologies.length > 5 && (
              <li className="px-1 py-1 text-xs text-slate-500">+{technologies.length - 5}</li>
            )}
          </ul>

          {(project.github_url || project.live_url) && (
            <div className="relative z-10 mt-5 flex gap-4 text-sm">
              {project.github_url && (
                <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-emerald-500">
                  GitHub <ExternalLink size={14} />
                </a>
              )}
              {project.live_url && (
                <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-emerald-500">
                  Live demo <ExternalLink size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </SpotlightCard>
    </TiltCard>
  )
}