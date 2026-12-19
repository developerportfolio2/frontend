import { useState } from 'react'

const DEVICON = {
  php: 'php',
  laravel: 'laravel',
  java: 'java',
  'spring-boot': 'spring',
  python: 'python',
  django: 'django',
  html5: 'html5',
  css3: 'css3',
  javascript: 'javascript',
  'react-js': 'react',
  'tailwind-css': 'tailwindcss',
  mysql: 'mysql',
  postgresql: 'postgresql',
  redis: 'redis',
  git: 'git',
  github: 'github',
  postman: 'postman',
  'vs-code': 'vscode',
  swagger: 'swagger',
}

const INVERT_IN_DARK = new Set(['github'])

export default function SkillIcon({ icon, name }) {
  const [failed, setFailed] = useState(false)
  const slug = DEVICON[icon]

  if (!slug || failed) {
    return (
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-500/10 text-xs font-bold text-emerald-500">
        {name.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
      alt=""
      width={32}
      height={32}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-8 w-8 ${INVERT_IN_DARK.has(slug) ? 'dark:invert' : ''}`}
    />
  )
}