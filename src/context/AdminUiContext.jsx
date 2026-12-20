import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import Modal from '../components/admin/Modal'
import { btnDanger, btnGhost } from '../components/admin/FormFields'
import { getDashboard } from '../services/adminService'

const AdminUiContext = createContext(null)

export function AdminUiProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const [dialog, setDialog] = useState(null)
  const [unread, setUnread] = useState(0)
  const nextId = useRef(0)

  const push = useCallback((type, message) => {
    const id = ++nextId.current
    setToasts((list) => [...list, { id, type, message }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4500)
  }, [])

  const toast = useMemo(
    () => ({ success: (message) => push('success', message), error: (message) => push('error', message) }),
    [push],
  )

  const confirm = useCallback((options) => new Promise((resolve) => setDialog({ ...options, resolve })), [])

  const settle = (result) => {
    if (!dialog) return
    dialog.resolve(result)
    setDialog(null)
  }

  const refreshUnread = useCallback(() => {
    getDashboard()
      .then((data) => setUnread(data.unread_messages))
      .catch(() => {})
  }, [])

  const value = useMemo(() => ({ toast, confirm, unread, refreshUnread }), [toast, confirm, unread, refreshUnread])

  return (
    <AdminUiContext.Provider value={value}>
      {children}

      <div
        className="pointer-events-none fixed bottom-4 right-4 z-[120] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}
              role={t.type === 'error' ? 'alert' : 'status'}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm shadow-lg dark:border-white/10 dark:bg-slate-900"
            >
              {t.type === 'error' ? (
                <CircleAlert size={18} className="mt-0.5 shrink-0 text-red-500" />
              ) : (
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-emerald-500" />
              )}
              <span>{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal open={!!dialog} onClose={() => settle(false)} title={dialog?.title ?? ''} size="sm">
        {dialog && (
          <>
            <p className="text-sm text-slate-600 dark:text-slate-300">{dialog.message}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className={btnGhost} onClick={() => settle(false)}>
                Cancel
              </button>
              <button type="button" className={btnDanger} onClick={() => settle(true)}>
                {dialog.confirmLabel ?? 'Delete'}
              </button>
            </div>
          </>
        )}
      </Modal>
    </AdminUiContext.Provider>
  )
}

export const useAdminUi = () => useContext(AdminUiContext)