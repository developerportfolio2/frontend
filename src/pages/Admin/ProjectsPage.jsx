import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, FolderKanban, Pencil, Plus, Trash2 } from 'lucide-react'
import { Badge, EmptyState, PageHeader, Pagination, QueryBoundary } from '../../components/admin/AdminUi'
import { btnPrimary, iconBtn, iconBtnDanger } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { getErrorMessage } from '../../utils/adminForm'

export default function ProjectsPage() {
  const { toast, confirm } = useAdminUi()
  const [page, setPage] = useState(1)
  const query = useAdminQuery(() => adminService.list('projects', { page }), [page])
  const projects = query.data?.data ?? []

  const togglePublished = async (project) => {
    try {
      await adminService.update('projects', project.id, { is_published: !project.is_published })
      toast.success(project.is_published ? 'Project hidden from the site.' : 'Project published.')
      query.reload()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  const handleDelete = async (project) => {
    const ok = await confirm({
      title: 'Delete project?',
      message: `“${project.title}” and its thumbnail will be permanently deleted.`,
    })
    if (!ok) return

    try {
      await adminService.remove('projects', project.id)
      toast.success('Project deleted.')
      query.reload()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <>
      <PageHeader
        title="Projects"
        description="Everything shown in your portfolio’s project section."
        action={
          <Link to="/admin/projects/new" className={btnPrimary}>
            <Plus size={16} /> New project
          </Link>
        }
      />

      <QueryBoundary query={query}>
        {projects.length === 0 ? (
          <EmptyState icon={FolderKanban} title="No projects yet" text="Create your first project." />
        ) : (
          <ul className="space-y-3">
            {projects.map((p) => (
              <li key={p.id} className="glass flex items-center gap-4 rounded-2xl p-4">
                {p.thumbnail_url ? (
                  <img src={p.thumbnail_url} alt="" className="h-14 w-20 shrink-0 rounded-lg object-cover" />
                ) : (
                  <span className="grid h-14 w-20 shrink-0 place-items-center rounded-lg bg-emerald-500/10 font-bold text-emerald-500">
                    {p.title.slice(0, 2).toUpperCase()}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.title}</p>
                  <p className="truncate text-sm text-slate-500">/{p.slug}</p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <Badge tone={p.is_published ? 'green' : 'amber'}>{p.is_published ? 'Published' : 'Draft'}</Badge>
                    {p.is_featured && <Badge>Featured</Badge>}
                    {p.category && <Badge>{p.category}</Badge>}
                  </div>
                </div>

                <div className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    onClick={() => togglePublished(p)}
                    aria-label={p.is_published ? `Hide ${p.title}` : `Publish ${p.title}`}
                    className={iconBtn}
                  >
                    {p.is_published ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                  <Link to={`/admin/projects/${p.id}`} aria-label={`Edit ${p.title}`} className={iconBtn}>
                    <Pencil size={16} />
                  </Link>
                  <button type="button" onClick={() => handleDelete(p)} aria-label={`Delete ${p.title}`} className={iconBtnDanger}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <Pagination page={page} lastPage={query.data?.meta?.last_page} onChange={setPage} />
      </QueryBoundary>
    </>
  )
}