
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft } from 'lucide-react'
import { Card, PageHeader, QueryBoundary, Spinner } from '../../components/admin/AdminUi'
import { FieldRenderer, FilePicker, btnGhost, btnPrimary } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import * as adminService from '../../services/adminService'
import { applyServerErrors, blank, getErrorMessage, toIntOrNull, toLines, useObjectUrl } from '../../utils/adminForm'

const fields = [
  { name: 'title', label: 'Title', required: true, full: true },
  { name: 'summary', label: 'Short summary (shown on cards)', required: true, type: 'textarea', rows: 2, full: true },
  { name: 'description', label: 'Description', required: true, type: 'textarea', rows: 8, full: true },
  { name: 'key_features', label: 'Key features', type: 'lines', rows: 5, full: true, hint: 'One feature per line.' },
  { name: 'technologies', label: 'Technologies', type: 'tags', full: true, hint: 'Type a technology and press Enter.' },
  { name: 'category', label: 'Category', hint: 'For example: Full-Stack' },
  { name: 'sort_order', label: 'Display order', type: 'number', hint: 'Lower numbers appear first.' },
  { name: 'github_url', label: 'GitHub repository URL', type: 'url' },
  { name: 'live_url', label: 'Live demo URL', type: 'url' },
  { name: 'slug', label: 'URL slug', full: true, hint: 'Leave empty to generate it from the title.' },
  { name: 'is_published', label: 'Published (visible on the site)', type: 'checkbox' },
  { name: 'is_featured', label: 'Featured on the home page', type: 'checkbox' },
]

const emptyValues = {
  title: '', summary: '', description: '', key_features: '', technologies: [], category: '',
  sort_order: '0', github_url: '', live_url: '', slug: '', is_published: true, is_featured: false,
}

function ProjectForm({ project }) {
  const navigate = useNavigate()
  const { toast } = useAdminUi()
  const isNew = !project
  const [file, setFile] = useState(null)
  const [formError, setFormError] = useState('')
  const preview = useObjectUrl(file)
  const thumbnail = preview ?? project?.thumbnail_url

  const {
    register, handleSubmit, control, watch, setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: project
      ? {
          title: project.title,
          summary: project.summary,
          description: project.description,
          key_features: (project.key_features ?? []).join('\n'),
          technologies: project.technologies ?? [],
          category: project.category ?? '',
          sort_order: String(project.sort_order ?? 0),
          github_url: project.github_url ?? '',
          live_url: project.live_url ?? '',
          slug: project.slug,
          is_published: project.is_published,
          is_featured: project.is_featured,
        }
      : emptyValues,
  })

  const onSubmit = async (v) => {
    setFormError('')
    try {
      const payload = {
        title: v.title.trim(),
        slug: blank(v.slug),
        summary: v.summary.trim(),
        description: v.description.trim(),
        key_features: toLines(v.key_features),
        category: blank(v.category),
        github_url: blank(v.github_url),
        live_url: blank(v.live_url),
        is_featured: v.is_featured,
        is_published: v.is_published,
        sort_order: toIntOrNull(v.sort_order) ?? 0,
        technologies: v.technologies,
      }

      const saved = isNew
        ? await adminService.create('projects', payload)
        : await adminService.update('projects', project.id, payload)

      if (file) {
        try {
          await adminService.upload(`/projects/${saved.id}/thumbnail`, 'thumbnail', file)
        } catch (err) {
          toast.error(`Project saved, but the thumbnail upload failed: ${getErrorMessage(err)}`)
          navigate('/admin/projects')
          return
        }
      }

      toast.success(isNew ? 'Project created.' : 'Project updated.')
      navigate('/admin/projects')
    } catch (err) {
      setFormError(applyServerErrors(err, setError) ? 'Please fix the highlighted fields.' : getErrorMessage(err))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <Card title="Details">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <FieldRenderer key={field.name} field={field} register={register} control={control} errors={errors} watch={watch} />
          ))}
        </div>
      </Card>

      <Card title="Thumbnail" description="JPG, PNG or WebP, up to 3 MB. A 16:9 screenshot works best.">
        <div className="space-y-4">
          {thumbnail && <img src={thumbnail} alt="Thumbnail preview" className="aspect-video w-full max-w-sm rounded-xl object-cover" />}
          <FilePicker id="thumbnail" accept="image/png,image/jpeg,image/webp" file={file} onChange={setFile} />
        </div>
      </Card>

      {formError && <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">{formError}</p>}

      <div className="flex justify-end gap-3">
        <Link to="/admin/projects" className={btnGhost}>Cancel</Link>
        <button type="submit" disabled={isSubmitting} className={btnPrimary}>
          {isSubmitting && <Spinner />} {isNew ? 'Create project' : 'Save changes'}
        </button>
      </div>
    </form>
  )
}

export default function ProjectFormPage() {
  const { id } = useParams()
  const query = useAdminQuery(() => (id ? adminService.getOne('projects', id) : Promise.resolve(null)), [id])

  return (
    <>
      <PageHeader
        title={id ? 'Edit project' : 'New project'}
        action={
          <Link to="/admin/projects" className="inline-flex items-center gap-1 text-sm text-emerald-500 hover:underline">
            <ArrowLeft size={16} /> All projects
          </Link>
        }
      />
      <QueryBoundary query={query}>
        <ProjectForm key={id ?? 'new'} project={query.data} />
      </QueryBoundary>
    </>
  )
}