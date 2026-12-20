import ResourceManager from '../../components/admin/ResourceManager'
import { blank } from '../../utils/adminForm'
import { formatRange } from '../../utils/dates'

const fields = [
  { name: 'institution', label: 'Institution', required: true, full: true },
  { name: 'degree', label: 'Degree', required: true },
  { name: 'major', label: 'Major' },
  { name: 'start_date', label: 'Start date', type: 'date', required: true },
  { name: 'end_date', label: 'End date', type: 'date', disabledIf: 'is_current' },
  { name: 'is_current', label: 'I am currently studying here', type: 'checkbox', full: true },
  { name: 'description', label: 'Description', type: 'textarea', full: true },
  { name: 'coursework', label: 'Relevant coursework', type: 'tags', full: true, hint: 'Type a course and press Enter.' },
]

const defaults = {
  institution: '', degree: '', major: '', start_date: '', end_date: '',
  is_current: false, description: '', coursework: [],
}

const toForm = (e) => ({
  institution: e.institution,
  degree: e.degree,
  major: e.major ?? '',
  start_date: e.start_date ?? '',
  end_date: e.end_date ?? '',
  is_current: e.is_current,
  description: e.description ?? '',
  coursework: e.coursework ?? [],
})

const toPayload = (v) => ({
  institution: v.institution.trim(),
  degree: v.degree.trim(),
  major: blank(v.major),
  start_date: v.start_date,
  end_date: v.is_current ? null : blank(v.end_date),
  is_current: v.is_current,
  description: blank(v.description),
  coursework: v.coursework,
})

const renderItem = (e) => ({
  title: `${e.degree}${e.major ? `, ${e.major}` : ''}`,
  subtitle: e.institution,
  meta: formatRange(e.start_date, e.end_date, e.is_current),
})

export default function EducationPage() {
  return (
    <ResourceManager
      title="Education"
      description="Your degrees and relevant coursework."
      noun="Education record"
      endpoint="educations"
      fields={fields}
      defaults={defaults}
      toForm={toForm}
      toPayload={toPayload}
      renderItem={renderItem}
    />
  )
}