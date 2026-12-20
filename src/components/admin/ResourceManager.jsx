import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import Modal from './Modal'
import { EmptyState, PageHeader, QueryBoundary, Spinner } from './AdminUi'
import { FieldRenderer, FilePicker, btnGhost, btnPrimary, iconBtn, iconBtnDanger } from './FormFields'
import useAdminQuery from '../../hooks/useAdminQuery'
import { useAdminUi } from '../../context/AdminUiContext'
import * as adminService from '../../services/adminService'
import { applyServerErrors, getErrorMessage } from '../../utils/adminForm'

export function ResourceForm({ endpoint, noun, item, fields, defaults, toForm, toPayload, upload, onSaved, onCancel }) {
  const { toast } = useAdminUi()
  const isNew = !item
  const [file, setFile] = useState(null)
  const [formError, setFormError] = useState('')
  const {
    register,
    handleSubmit,
    control,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: isNew ? defaults : toForm(item) })

  const onSubmit = async (values) => {
    setFormError('')
    try {
      const payload = toPayload(values)
      const saved = isNew
        ? await adminService.create(endpoint, payload)
        : await adminService.update(endpoint, item.id, payload)

      if (upload && file) {
        try {
          await adminService.upload(upload.path(saved.id), upload.field, file)
        } catch (err) {
          toast.error(`${noun} saved, but the file upload failed: ${getErrorMessage(err)}`)
          onSaved()
          return
        }
      }

      toast.success(`${noun} ${isNew ? 'created' : 'updated'}.`)
      onSaved()
    } catch (err) {
      setFormError(applyServerErrors(err, setError) ? 'Please fix the highlighted fields.' : getErrorMessage(err))
    }
  }

  const currentFile = upload?.current?.(item)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <FieldRenderer
            key={field.name}
            field={field}
            register={register}
            control={control}
            errors={errors}
            watch={watch}
          />
        ))}
      </div>

      {upload && (
        <div>
          <p className="mb-1.5 text-sm font-medium">{upload.label}</p>
          {currentFile && (
            <a href={currentFile} target="_blank" rel="noopener noreferrer" className="mb-2 block text-sm text-emerald-500 hover:underline">
              View current file
            </a>
          )}
          <FilePicker id="f-upload" accept={upload.accept} file={file} onChange={setFile} hint={upload.hint} />
        </div>
      )}

      {formError && (
        <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
          {formError}
        </p>
      )}

      <div className="flex justify-end gap-3">
        <button type="button" className={btnGhost} onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" disabled={isSubmitting} className={btnPrimary}>
          {isSubmitting && <Spinner />}
          Save
        </button>
      </div>
    </form>
  )
}

export default function ResourceManager({
  title,
  description,
  noun,
  endpoint,
  fields,
  defaults,
  toForm,
  toPayload,
  renderItem,
  upload,
}) {
  const { toast, confirm } = useAdminUi()
  const query = useAdminQuery(() => adminService.list(endpoint).then((r) => r.data), [endpoint])
  const [editing, setEditing] = useState(null) // null | 'new' | an item
  const items = query.data ?? []

  const close = () => setEditing(null)
  const saved = () => {
    close()
    query.reload()
  }

  const handleDelete = async (item) => {
    const ok = await confirm({
      title: `Delete ${noun.toLowerCase()}?`,
      message: `“${renderItem(item).title}” will be permanently deleted.`,
    })
    if (!ok) return

    try {
      await adminService.remove(endpoint, item.id)
      toast.success(`${noun} deleted.`)
      query.reload()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        action={
          <button type="button" className={btnPrimary} onClick={() => setEditing('new')}>
            <Plus size={16} /> Add {noun.toLowerCase()}
          </button>
        }
      />

      <QueryBoundary query={query}>
        {items.length === 0 ? (
          <EmptyState title={`No ${title.toLowerCase()} yet`} text="Use the button above to add the first one." />
        ) : (
          <ul className="space-y-3">
            {items.map((item) => {
              const { title: itemTitle, subtitle, meta } = renderItem(item)
              return (
                <li key={item.id} className="glass flex items-start justify-between gap-4 rounded-2xl p-5">
                  <div className="min-w-0">
                    <p className="font-semibold">{itemTitle}</p>
                    {subtitle && <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>}
                    {meta && <p className="mt-1 text-xs text-slate-500">{meta}</p>}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button type="button" aria-label={`Edit ${itemTitle}`} className={iconBtn} onClick={() => setEditing(item)}>
                      <Pencil size={16} />
                    </button>
                    <button type="button" aria-label={`Delete ${itemTitle}`} className={iconBtnDanger} onClick={() => handleDelete(item)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </QueryBoundary>

      <Modal
        open={editing !== null}
        onClose={close}
        size="lg"
        title={editing === 'new' ? `Add ${noun.toLowerCase()}` : `Edit ${noun.toLowerCase()}`}
      >
        {editing !== null && (
          <ResourceForm
            key={editing === 'new' ? 'new' : editing.id}
            endpoint={endpoint}
            noun={noun}
            item={editing === 'new' ? null : editing}
            fields={fields}
            defaults={defaults}
            toForm={toForm}
            toPayload={toPayload}
            upload={upload}
            onSaved={saved}
            onCancel={close}
          />
        )}
      </Modal>
    </>
  )
}