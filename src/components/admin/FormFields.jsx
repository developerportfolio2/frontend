import { useState } from 'react'
import { Controller } from 'react-hook-form'
import { Upload, X } from 'lucide-react'

export const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 aria-invalid:border-red-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/15 dark:bg-white/5 dark:[color-scheme:dark]'

const button =
  'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60'

export const btnPrimary = `${button} bg-emerald-500 text-white hover:bg-emerald-600`
export const btnGhost = `${button} border border-slate-300 hover:bg-slate-100 dark:border-white/15 dark:hover:bg-white/10`
export const btnDanger = `${button} bg-red-500 text-white hover:bg-red-600`
export const iconBtn =
  'rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white'
export const iconBtnDanger = 'rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-500'

export function Field({ id, label, required, error, hint, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

export function TagInput({ id, value = [], onChange, placeholder = 'Type and press Enter' }) {
  const [text, setText] = useState('')

  const add = (raw) => {
    const item = raw.trim()
    if (!item) return
    if (!value.some((v) => v.toLowerCase() === item.toLowerCase())) onChange([...value, item])
    setText('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      add(text)
    } else if (e.key === 'Backspace' && !text && value.length) {
      onChange(value.slice(0, -1))
    }
  }

  return (
    <div className="flex flex-wrap gap-2 rounded-xl border border-slate-300 p-2 focus-within:border-emerald-500 focus-within:ring-4 focus-within:ring-emerald-500/15 dark:border-white/15 dark:bg-white/5">
      {value.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-600 dark:text-emerald-400"
        >
          {item}
          <button type="button" onClick={() => onChange(value.filter((v) => v !== item))} aria-label={`Remove ${item}`}>
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => add(text)}
        placeholder={value.length ? '' : placeholder}
        className="min-w-[8rem] flex-1 bg-transparent px-1 py-1 text-sm outline-none"
      />
    </div>
  )
}

export function FilePicker({ id, accept, file, onChange, hint }) {
  return (
    <div>
      <input
        id={id}
        type="file"
        accept={accept}
        className="peer sr-only"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      <label htmlFor={id} className={`${btnGhost} cursor-pointer peer-focus-visible:ring-4 peer-focus-visible:ring-emerald-500/30`}>
        <Upload size={16} />
        {file ? 'Change file' : 'Choose file'}
      </label>
      {file && <span className="ml-3 text-sm text-slate-500">{file.name}</span>}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

export function FieldRenderer({ field, register, control, errors, watch }) {
  const { name, label, type = 'text', required, options, hint, rows = 4, full, disabledIf } = field
  const error = errors[name]?.message
  const id = `f-${name}`
  const span = full ? 'sm:col-span-2' : ''
  const rules = { required: required ? `${label} is required` : false }
  const disabled = disabledIf ? !!watch(disabledIf) : false
  const aria = { id, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-error` : undefined }

  if (type === 'checkbox') {
    return (
      <div className={span}>
        <label className="inline-flex items-center gap-3 text-sm font-medium">
          <input type="checkbox" className="h-4 w-4 accent-emerald-500" {...register(name)} />
          {label}
        </label>
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      </div>
    )
  }

  let input
  if (type === 'textarea' || type === 'lines') {
    input = <textarea rows={rows} className={`${inputClass} resize-y`} {...aria} {...register(name, rules)} />
  } else if (type === 'select') {
    input = (
      <select className={inputClass} {...aria} {...register(name, rules)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    )
  } else if (type === 'tags') {
    input = (
      <Controller
        name={name}
        control={control}
        render={({ field: f }) => <TagInput id={id} value={f.value ?? []} onChange={f.onChange} />}
      />
    )
  } else {
    input = <input type={type} disabled={disabled} className={inputClass} {...aria} {...register(name, rules)} />
  }

  return (
    <Field id={id} label={label} required={required} error={error} hint={hint} className={span}>
      {input}
    </Field>
  )
}