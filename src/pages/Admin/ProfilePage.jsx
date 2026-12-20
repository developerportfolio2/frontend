import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Card, PageHeader, QueryBoundary, Spinner } from '../../components/admin/AdminUi'
import { FieldRenderer, FilePicker, btnPrimary, inputClass } from '../../components/admin/FormFields'
import { useAdminUi } from '../../context/AdminUiContext'
import useAdminQuery from '../../hooks/useAdminQuery'
import { getProfile, getSocialLinks } from '../../services/portfolioService'
import * as adminService from '../../services/adminService'
import { applyServerErrors, blank, getErrorMessage, toIntOrNull, useObjectUrl } from '../../utils/adminForm'

const fields = [
  { name: 'full_name', label: 'Full name', required: true },
  { name: 'title', label: 'Professional title', required: true },
  { name: 'short_intro', label: 'Short intro (shown in the hero)', type: 'textarea', rows: 2, full: true },
  { name: 'bio', label: 'Bio', type: 'textarea', rows: 6, full: true, hint: 'Separate paragraphs with a blank line.' },
  { name: 'career_objective', label: 'Career objective', type: 'textarea', rows: 3, full: true },
  { name: 'email', label: 'Public email', type: 'email', required: true },
  { name: 'phone', label: 'Phone' },
  { name: 'location', label: 'Location' },
  { name: 'years_experience', label: 'Years of experience', type: 'number', hint: 'Leave empty unless accurate. It is hidden on the site when empty.' },
]

function ProfileForm({ profile, onSaved }) {
  const { toast } = useAdminUi()
  const [formError, setFormError] = useState('')
  const {
    register, handleSubmit, control, watch, setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      full_name: profile.full_name,
      title: profile.title,
      short_intro: profile.short_intro ?? '',
      bio: profile.bio ?? '',
      career_objective: profile.career_objective ?? '',
      email: profile.email,
      phone: profile.phone ?? '',
      location: profile.location ?? '',
      years_experience: profile.years_experience ?? '',
    },
  })

  const onSubmit = async (v) => {
    setFormError('')
    try {
      await adminService.updateProfile({
        full_name: v.full_name.trim(),
        title: v.title.trim(),
        short_intro: blank(v.short_intro),
        bio: blank(v.bio),
        career_objective: blank(v.career_objective),
        email: v.email.trim(),
        phone: blank(v.phone),
        location: blank(v.location),
        years_experience: toIntOrNull(v.years_experience),
      })
      toast.success('Profile updated.')
      onSaved()
    } catch (err) {
      setFormError(applyServerErrors(err, setError) ? 'Please fix the highlighted fields.' : getErrorMessage(err))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <FieldRenderer key={field.name} field={field} register={register} control={control} errors={errors} watch={watch} />
        ))}
      </div>
      {formError && <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">{formError}</p>}
      <button type="submit" disabled={isSubmitting} className={btnPrimary}>
        {isSubmitting && <Spinner />} Save profile
      </button>
    </form>
  )
}

function AvatarCard({ profile, onSaved }) {
  const { toast } = useAdminUi()
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const preview = useObjectUrl(file)
  const shown = preview ?? profile.avatar_url

  const save = async () => {
    setBusy(true)
    try {
      await adminService.upload('/profile/avatar', 'avatar', file)
      toast.success('Photo updated.')
      setFile(null)
      onSaved()
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card title="Profile photo" description="JPG, PNG or WebP, up to 2 MB. A square image works best.">
      <div className="flex flex-wrap items-center gap-6">
        {shown ? (
          <img src={shown} alt="Current profile" className="h-24 w-24 rounded-2xl object-cover" />
        ) : (
          <span className="grid h-24 w-24 place-items-center rounded-2xl bg-emerald-500/10 text-2xl font-bold text-emerald-500">
            {profile.full_name.slice(0, 2).toUpperCase()}
          </span>
        )}
        <div className="space-y-3">
          <FilePicker id="avatar" accept="image/png,image/jpeg,image/webp" file={file} onChange={setFile} />
          {file && (
            <button type="button" onClick={save} disabled={busy} className={btnPrimary}>
              {busy && <Spinner />} Upload photo
            </button>
          )}
        </div>
      </div>
    </Card>
  )
}

function SocialRow({ link, onSaved }) {
  const { toast } = useAdminUi()
  const [url, setUrl] = useState(link.url)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const save = async () => {
    setBusy(true)
    setError('')
    try {
      await adminService.updateSocialLink(link.platform, { url: url.trim() })
      toast.success(`${link.label} link updated.`)
      onSaved()
    } catch (err) {
      setError(err.response?.data?.errors?.url?.[0] ?? getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <label htmlFor={`social-${link.platform}`} className="mb-1.5 block text-sm font-medium">{link.label}</label>
      <div className="flex gap-3">
        <input
          id={`social-${link.platform}`}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-invalid={!!error}
          className={inputClass}
        />
        <button type="button" onClick={save} disabled={busy || url === link.url} className={btnPrimary}>
          {busy && <Spinner />} Save
        </button>
      </div>
      {error && <p role="alert" className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default function ProfilePage() {
  const query = useAdminQuery(async () => {
    const [profile, links] = await Promise.all([getProfile(), getSocialLinks()])
    return { profile, links }
  }, [])

  return (
    <>
      <PageHeader title="Profile" description="Your details, photo and social links." />
      <QueryBoundary query={query}>
        {query.data && (
          <div className="space-y-6">
            <AvatarCard profile={query.data.profile} onSaved={query.reload} />
            <Card title="Personal information">
              <ProfileForm profile={query.data.profile} onSaved={query.reload} />
            </Card>
            <Card title="Social links" description="Use https:// links, or mailto: for email.">
              <div className="space-y-5">
                {query.data.links.map((link) => (
                  <SocialRow key={`${link.platform}-${link.url}`} link={link} onSaved={query.reload} />
                ))}
              </div>
            </Card>
          </div>
        )}
      </QueryBoundary>
    </>
  )
}