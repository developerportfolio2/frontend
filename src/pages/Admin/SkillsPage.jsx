import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import Modal from '../../components/admin/Modal'
import { ResourceForm } from '../../components/admin/ResourceManager'
import { Card, EmptyState, PageHeader, QueryBoundary } from '../../components/admin/AdminUi'
import { btnGhost, btnPrimary, iconBtn, iconBtnDanger } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { blank, getErrorMessage } from '../../utils/adminForm'

const categoryFields = [
  { name: 'name', label: 'Category name', required: true, full: true },
  { name: 'sort_order', label: 'Display order', type: 'number', hint: 'Lower numbers appear first.' },
]

const skillFields = [
  { name: 'name', label: 'Skill name', required: true, full: true },
  { name: 'icon', label: 'Icon key', hint: 'For example: react-js, laravel, mysql. Empty shows initials.' },
  {
    name: 'level', label: 'Level', type: 'select',
    options: [
      { value: '', label: 'Not shown' },
      { value: 'learning', label: 'Learning' },
      { value: 'intermediate', label: 'Intermediate' },
      { value: 'advanced', label: 'Advanced' },
    ],
  },
  { name: 'sort_order', label: 'Display order', type: 'number' },
]

const order = (v) => (v.sort_order === '' || v.sort_order == null ? {} : { sort_order: Number(v.sort_order) })

const categoryToForm = (c) => ({ name: c.name, sort_order: c.sort_order ?? '' })
const categoryToPayload = (v) => ({ name: v.name.trim(), ...order(v) })

const skillToForm = (s) => ({ name: s.name, icon: s.icon ?? '', level: s.level ?? '', sort_order: s.sort_order ?? '' })
const skillToPayload = (categoryId) => (v) => ({
  skill_category_id: categoryId,
  name: v.name.trim(),
  icon: blank(v.icon),
  level: blank(v.level),
  ...order(v),
})

export default function SkillsPage() {
  const { toast, confirm } = useAdminUi()
  const query = useAdminQuery(() => adminService.list('skill-categories').then((r) => r.data), [])
  const [dialog, setDialog] = useState(null)
  const categories = query.data ?? []

  const close = () => setDialog(null)
  const saved = () => {
    close()
    query.reload()
  }

  const handleDelete = async (resource, item, label) => {
    const ok = await confirm({ title: `Delete ${label}?`, message: `“${item.name}” will be permanently deleted.` })
    if (!ok) return

    try {
      await adminService.remove(resource, item.id)
      toast.success('Deleted.')
      query.reload()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  const title = !dialog
    ? ''
    : dialog.kind === 'category'
      ? dialog.item ? 'Edit category' : 'New category'
      : dialog.item ? 'Edit skill' : 'New skill'

  return (
    <>
      <PageHeader
        title="Skills"
        description="Group your skills into categories."
        action={
          <button type="button" className={btnPrimary} onClick={() => setDialog({ kind: 'category' })}>
            <Plus size={16} /> Add category
          </button>
        }
      />

      <QueryBoundary query={query}>
        {categories.length === 0 ? (
          <EmptyState title="No categories yet" text="Add a category such as “Backend Development”, then add skills to it." />
        ) : (
          <div className="space-y-6">
            {categories.map((c) => (
              <Card key={c.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold">{c.name}</h2>
                  <div className="flex items-center gap-1">
                    <button type="button" className={btnGhost} onClick={() => setDialog({ kind: 'skill', categoryId: c.id })}>
                      <Plus size={16} /> Add skill
                    </button>
                    <button type="button" aria-label={`Edit ${c.name}`} className={iconBtn} onClick={() => setDialog({ kind: 'category', item: c })}>
                      <Pencil size={16} />
                    </button>
                    <button type="button" aria-label={`Delete ${c.name}`} className={iconBtnDanger} onClick={() => handleDelete('skill-categories', c, 'category')}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {c.skills.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-500">No skills in this category yet.</p>
                ) : (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.skills.map((s) => (
                      <li key={s.id} className="inline-flex items-center gap-1 rounded-full border border-slate-200 py-1 pl-3 pr-1 text-sm dark:border-white/15">
                        {s.name}
                        {s.level && <span className="text-xs text-slate-500">· {s.level}</span>}
                        <button type="button" aria-label={`Edit ${s.name}`} className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => setDialog({ kind: 'skill', categoryId: c.id, item: s })}>
                          <Pencil size={12} />
                        </button>
                        <button type="button" aria-label={`Delete ${s.name}`} className="rounded-full p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-500" onClick={() => handleDelete('skills', s, 'skill')}>
                          <X size={12} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        )}
      </QueryBoundary>

      <Modal open={!!dialog} onClose={close} title={title}>
        {dialog?.kind === 'category' && (
          <ResourceForm
            key={dialog.item?.id ?? 'new-category'}
            endpoint="skill-categories"
            noun="Category"
            item={dialog.item ?? null}
            fields={categoryFields}
            defaults={{ name: '', sort_order: '' }}
            toForm={categoryToForm}
            toPayload={categoryToPayload}
            onSaved={saved}
            onCancel={close}
          />
        )}
        {dialog?.kind === 'skill' && (
          <ResourceForm
            key={dialog.item?.id ?? 'new-skill'}
            endpoint="skills"
            noun="Skill"
            item={dialog.item ?? null}
            fields={skillFields}
            defaults={{ name: '', icon: '', level: '', sort_order: '' }}
            toForm={skillToForm}
            toPayload={skillToPayload(dialog.categoryId)}
            onSaved={saved}
            onCancel={close}
          />
        )}
      </Modal>
    </>
  )
}