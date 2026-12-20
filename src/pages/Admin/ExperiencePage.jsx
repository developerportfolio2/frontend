import ResourceManager from '../../components/admin/ResourceManager'
import { blank, toLines } from '../../utils/adminForm'
import { formatRange, humanize } from '../../utils/dates'

const TYPES = ['full-time', 'part-time', 'internship', 'freelance', 'contract', 'personal-project', 'self-learning']

const fields = [
  { name: 'company', label: 'Company or project', required: true },
  { name: 'position', label: 'Position', required: true },
  {
    name: 'employment_type', label: 'Type', type: 'select', required: true,
    options: [{ value: '', label: 'Select…' }, ...TYPES.map((t) => ({ value: t, label: humanize(t) }))],
    hint: 'Use Personal project or Self-learning if this was not a job.',
  },
  { name: 'location', label: 'Location' },
  { name: 'start_date', label: 'Start date', type: 'date', required: true },
  { name: 'end_date', label: 'End date', type: 'date', disabledIf: 'is_current' },
  { name: 'is_current', label: 'I currently do this', type: 'checkbox', full: true },
  { name: 'responsibilities', label: 'Responsibilities', type: 'lines', rows: 4, full: true, hint: 'One per line.' },
  { name: 'achievements', label: 'Achievements', type: 'lines', rows: 4, full: true, hint: 'One per line.' },
]

const defaults = {
  company: '', position: '', employment_type: '', location: '', start_date: '', end_date: '',
  is_current: false, responsibilities: '', achievements: '',
}

const toForm = (e) => ({
  company: e.company,
  position: e.position,
  employment_type: e.employment_type,
  location: e.location ?? '',
  start_date: e.start_date ?? '',
  end_date: e.end_date ?? '',
  is_current: e.is_current,
  responsibilities: (e.responsibilities ?? []).join('\n'),
  achievements: (e.achievements ?? []).join('\n'),
})

const toPayload = (v) => ({
  company: v.company.trim(),
  position: v.position.trim(),
  employment_type: v.employment_type,
  location: blank(v.location),
  start_date: v.start_date,
  end_date: v.is_current ? null : blank(v.end_date),
  is_current: v.is_current,
  responsibilities: toLines(v.responsibilities),
  achievements: toLines(v.achievements),
})

const renderItem = (e) => ({
  title: e.position,
  subtitle: `${e.company} · ${humanize(e.employment_type)}`,
  meta: formatRange(e.start_date, e.end_date, e.is_current),
})

export default function ExperiencePage() {
  return (
    <ResourceManager
      title="Experience"
      description="Jobs, internships, freelance work, personal projects and self-learning. Only add what is real."
      noun="Experience"
      endpoint="experiences"
      fields={fields}
      defaults={defaults}
      toForm={toForm}
      toPayload={toPayload}
      renderItem={renderItem}
    />
  )
}