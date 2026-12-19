const fmt = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
const parse = (iso) => new Date(`${iso}T00:00:00`)

export const formatDate = (iso) => fmt.format(parse(iso))

export const formatRange = (start, end, isCurrent) =>
  `${formatDate(start)} – ${isCurrent || !end ? 'Present' : formatDate(end)}`

export const humanize = (value = '') => value.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())