import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award, Briefcase, ExternalLink, FileText, FolderKanban, GraduationCap,
  LayoutDashboard, LogOut, Mail, Menu, Moon, Sun, User, Wrench, X,
} from 'lucide-react'
import PageLoader from '../components/common/PageLoader'
import { useAuth } from '../context/AuthContext'
import { useAdminUi } from '../context/AdminUiContext'
import { useTheme } from '../context/ThemeContext'

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile', icon: User },
  { to: '/admin/resume', label: 'CV / Resume', icon: FileText },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Wrench },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/certificates', label: 'Certificates', icon: Award },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
]

const itemClass =
  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const { unread } = useAdminUi()

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5 text-lg font-bold">
        Admin<span className="text-emerald-500">.</span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3" aria-label="Admin">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'
              }`
            }
          >
            <Icon size={18} />
            {label}
            {to === '/admin/messages' && unread > 0 && (
              <span className="ml-auto rounded-full bg-emerald-500 px-2 py-0.5 text-xs text-white">{unread}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-slate-200 p-3 dark:border-white/10">
        <p className="truncate px-3 pb-1 text-xs text-slate-500">{user?.email}</p>
        <a href="/" target="_blank" rel="noopener noreferrer" className={itemClass}>
          <ExternalLink size={18} /> View site
        </a>
        <button type="button" onClick={toggleTheme} className={itemClass}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button type="button" onClick={logout} className={itemClass}>
          <LogOut size={18} /> Sign out
        </button>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { pathname } = useLocation()
  const { refreshUnread } = useAdminUi()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    refreshUnread()
  }, [refreshUnread])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900 lg:block">
        <SidebarContent />
      </aside>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-white/10 dark:bg-slate-900/80 lg:hidden">
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-white/10">
          <Menu size={20} />
        </button>
        <span className="font-bold">
          Admin<span className="text-emerald-500">.</span>
        </span>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 lg:hidden"
            >
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-4 rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-white/10">
                <X size={18} />
              </button>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="lg:pl-64">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  )
}