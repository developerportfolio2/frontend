import { Link } from 'react-router-dom'
import { FileText, FolderKanban, Inbox, Mail, Plus, User, Wrench } from 'lucide-react'
import { Card, EmptyState, PageHeader, QueryBoundary } from '../../components/admin/AdminUi'
import { btnGhost } from '../../components/admin/FormFields'
import CountUp from '../../components/animations/CountUp'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { formatDateTime } from '../../utils/adminForm'

function Body({ data }) {
  const stats = [
    { label: 'Projects', value: data.projects, note: `${data.published_projects} published`, icon: FolderKanban, to: '/admin/projects' },
    { label: 'Skills', value: data.skills, icon: Wrench, to: '/admin/skills' },
    { label: 'Messages', value: data.messages, icon: Mail, to: '/admin/messages' },
    { label: 'Unread', value: data.unread_messages, icon: Inbox, to: '/admin/messages' },
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, note, icon: Icon, to }) => (
          <Link key={label} to={to} className="glass rounded-2xl p-5 transition hover:border-emerald-500/40">
            <Icon size={20} className="text-emerald-500" />
            <p className="mt-3 text-3xl font-bold">
              <CountUp to={value} />
            </p>
            <p className="text-sm text-slate-500">{note ?? label}</p>
          </Link>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/admin/projects/new" className={btnGhost}>
          <Plus size={16} /> Add project
        </Link>
        <Link to="/admin/resume" className={btnGhost}>
          <FileText size={16} /> Upload CV
        </Link>
        <Link to="/admin/profile" className={btnGhost}>
          <User size={16} /> Edit profile
        </Link>
      </div>

      <Card title="Recent messages">
        {data.recent_messages.length === 0 ? (
          <EmptyState icon={Mail} title="No messages yet" text="Messages from your contact form appear here." />
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-white/10">
            {data.recent_messages.map((m) => (
              <li key={m.id} className="flex items-start gap-3 py-3">
                <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${m.is_read ? 'bg-transparent' : 'bg-emerald-500'}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {m.name} <span className="font-normal text-slate-500">· {m.subject}</span>
                  </p>
                  <p className="truncate text-sm text-slate-500">{m.message}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-500">{formatDateTime(m.created_at)}</span>
              </li>
            ))}
          </ul>
        )}
        <Link to="/admin/messages" className="mt-4 inline-block text-sm text-emerald-500 hover:underline">
          Open inbox →
        </Link>
      </Card>
    </div>
  )
}

export default function Dashboard() {
  const query = useAdminQuery(adminService.getDashboard, [])

  return (
    <>
      <PageHeader title="Dashboard" description="An overview of your portfolio." />
      <QueryBoundary query={query}>{query.data && <Body data={query.data} />}</QueryBoundary>
    </>
  )
}