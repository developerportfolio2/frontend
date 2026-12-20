import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import useActiveSection from '../../hooks/useActiveSection'
import { scrollToId, scrollToTop } from '../../utils/smoothScroll'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
const IDS = LINKS.map((l) => l.id)

export default function Navbar() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const scrolledTo = useActiveSection(IDS, onHome)
  const active = onHome ? scrolledTo : pathname.startsWith('/projects') ? 'projects' : null

    const goTo = (e, id) => {
    setOpen(false)
    if (onHome) {
      e.preventDefault()
      scrollToId(id)
    }
  }

  const goTop = () => {
    setOpen(false)
    if (onHome) scrollToTop()
  }

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )

  const linkClass = (id) =>
    `relative px-3 py-2 text-sm font-medium transition-colors ${
      active === id ? 'text-emerald-500' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
      <motion.div
      style={{ scaleX: progress }}
      className="absolute inset-x-0 bottom-0 h-0.5 origin-right bg-linear-to-l from-emerald-400 to-cyan-400"
      aria-hidden="true"
    />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <Link to="/" onClick={goTop} className="text-lg font-bold">
          Portfolio<span className="text-emerald-500">.</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.id}
              to={{ pathname: '/', hash: `#${l.id}` }}
              onClick={(e) => goTo(e, l.id)}
              aria-current={active === l.id ? 'true' : undefined}
              className={linkClass(l.id)}
            >
              {l.label}
              {active === l.id && (
                <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-emerald-500" />
              )}
            </Link>
          ))}
          {themeButton}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          {themeButton}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-white/10"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-slate-200/60 dark:border-white/10 md:hidden"
          >
            <div className="flex flex-col px-4 py-3">
              {LINKS.map((l) => (
                <Link
                  key={l.id}
                  to={{ pathname: '/', hash: `#${l.id}` }}
                  onClick={(e) => goTo(e, l.id)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${active === l.id ? 'text-emerald-500' : 'text-slate-600 dark:text-slate-300'}`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}