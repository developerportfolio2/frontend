import ResourceManager from '../../components/admin/ResourceManager'
import { blank } from '../../utils/adminForm'
import { formatDate } from '../../utils/dates'

const fields = [
  { name: 'name', label: 'Certificate name', required: true, full: true },
  { name: 'issuer', label: 'Issuing organization', required: true, full: true },
  { name: 'issue_date', label: 'Issue date', type: 'date', required: true },
  { name: 'expiry_date', label: 'Expiry date', type: 'date' },
  { name: 'verification_url', label: 'Verification URL', type: 'url', full: true },
]

const defaults = { name: '', issuer: '', issue_date: '', expiry_date: '', verification_url: '' }

const toForm = (c) => ({
  name: c.name,
  issuer: c.issuer,
  issue_date: c.issue_date ?? '',
  expiry_date: c.expiry_date ?? '',
  verification_url: c.verification_url ?? '',
})

const toPayload = (v) => ({
  name: v.name.trim(),
  issuer: v.issuer.trim(),
  issue_date: v.issue_date,
  expiry_date: blank(v.expiry_date),
  verification_url: blank(v.verification_url),
})

const renderItem = (c) => ({
  title: c.name,
  subtitle: c.issuer,
  meta: `Issued ${formatDate(c.issue_date)}${c.file_url ? ' · file attached' : ''}`,
})

const upload = {
  field: 'file',
  path: (id) => `/certificates/${id}/file`,
  accept: 'application/pdf,image/png,image/jpeg,image/webp',
  label: 'Certificate file (optional)',
  hint: 'PDF or image, up to 5 MB.',
  current: (item) => item?.file_url,
}

export default function CertificatesPage() {
  return (
    <ResourceManager
      title="Certificates"
      description="Courses and certifications you have completed."
      noun="Certificate"
      endpoint="certificates"
      fields={fields}
      defaults={defaults}
      toForm={toForm}
      toPayload={toPayload}
      renderItem={renderItem}
      upload={upload}
    />
  )
}