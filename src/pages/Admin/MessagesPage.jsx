import { useState } from 'react'
import { Mail, Reply, Trash2 } from 'lucide-react'
import Modal from '../../components/admin/Modal'
import { EmptyState, PageHeader, Pagination, QueryBoundary } from '../../components/admin/AdminUi'
import { btnDanger, btnGhost, btnPrimary } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { formatDateTime, getErrorMessage } from '../../utils/adminForm'

export default function MessagesPage() {
  const { toast, confirm, refreshUnread } = useAdminUi()
  const [page, setPage] = useState(1)
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [selected, setSelected] = useState(null)
  const query = useAdminQuery(
    () => adminService.list('messages', { page, unread: unreadOnly ? 1 : undefined }),
    [page, unreadOnly],
  )
  const messages = query.data?.data ?? []

  const setRead = async (message, isRead) => {
    try {
      const updated = await adminService.markMessageRead(message.id, isRead)
      setSelected((current) => (current?.id === message.id ? updated : current))
      query.reload()
      refreshUnread()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  const open = (message) => {
    setSelected(message)
    if (!message.is_read) setRead(message, true)
  }

  const handleDelete = async (message) => {
    const ok = await confirm({
      title: 'Delete message?',
      message: `The message from ${message.name} will be permanently deleted.`,
    })
    if (!ok) return

    try {
      await adminService.remove('messages', message.id)
      setSelected(null)
      toast.success('Message deleted.')
      query.reload()
      refreshUnread()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  const changeFilter = (value) => {
    setUnreadOnly(value)
    setPage(1)
  }

  return (
    <>
      <PageHeader title="Messages" description="Messages sent through your contact form." />

      <div className="mb-5 flex gap-2" role="group" aria-label="Filter messages">
        {[
          { label: 'All', value: false },
          { label: 'Unread', value: true },
        ].map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={unreadOnly === f.value}
            onClick={() => changeFilter(f.value)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              unreadOnly === f.value
                ? 'border-emerald-500 bg-emerald-500 text-white'
                : 'border-slate-300 hover:border-emerald-500 dark:border-white/15'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <QueryBoundary query={query}>
        {messages.length === 0 ? (
          <EmptyState icon={Mail} title={unreadOnly ? 'No unread messages' : 'No messages yet'} text="New messages from visitors appear here." />
        ) : (
          <ul className="space-y-3">
            {messages.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => open(m)}
                  className="glass flex w-full items-start gap-3 rounded-2xl p-4 text-left transition hover:border-emerald-500/40"
                >
                  <span
                    className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${m.is_read ? 'bg-transparent' : 'bg-emerald-500'}`}
                    aria-label={m.is_read ? undefined : 'Unread'}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-3">
                      <span className={m.is_read ? '' : 'font-semibold'}>{m.name}</span>
                      <span className="shrink-0 text-xs text-slate-500">{formatDateTime(m.created_at)}</span>
                    </span>
                    <span className="block truncate text-sm">{m.subject}</span>
                    <span className="block truncate text-sm text-slate-500">{m.message}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={page} lastPage={query.data?.meta?.last_page} onChange={setPage} />
      </QueryBoundary>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.subject ?? ''} size="lg">
        {selected && (
          <div className="space-y-5">
            <div className="text-sm">
              <p>
                <span className="font-medium">{selected.name}</span>{' '}
                <a href={`mailto:${selected.email}`} className="text-emerald-500 hover:underline">
                  &lt;{selected.email}&gt;
                </a>
              </p>
              <p className="text-slate-500">
                {formatDateTime(selected.created_at)} · IP {selected.ip_address ?? 'unknown'}
              </p>
            </div>

            <p className="whitespace-pre-wrap rounded-xl bg-slate-100 p-4 text-sm leading-relaxed dark:bg-white/5">
              {selected.message}
            </p>

            <div className="flex flex-wrap justify-between gap-3">
              <button type="button" className={btnDanger} onClick={() => handleDelete(selected)}>
                <Trash2 size={16} /> Delete
              </button>
              <div className="flex flex-wrap gap-3">
                <button type="button" className={btnGhost} onClick={() => setRead(selected, !selected.is_read)}>
                  Mark as {selected.is_read ? 'unread' : 'read'}
                </button>
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                  className={btnPrimary}
                >
                  <Reply size={16} /> Reply by email
                </a>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}