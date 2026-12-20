import { useEffect, useState } from 'react'

export function getErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  if (!err.response) return 'Cannot reach the server. Check that the API is running.'
  if (err.response.status === 429) return 'Too many attempts. Please wait a minute and try again.'
  return err.response.data?.message ?? fallback
}

// Puts Laravel validation errors (422) under the matching form fields.
export function applyServerErrors(err, setError) {
  const errors = err.response?.data?.errors
  if (err.response?.status !== 422 || !errors) return false

  Object.entries(errors).forEach(([key, messages]) =>
    setError(key.split('.')[0], { type: 'server', message: messages[0] }),
  )
  return true
}

export const blank = (value) => {
  const text = typeof value === 'string' ? value.trim() : ''
  return text === '' ? null : text
}

export const toLines = (text) =>
  (text ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

export const toIntOrNull = (value) =>
  value === '' || value == null || Number.isNaN(Number(value)) ? null : Math.trunc(Number(value))

export const formatDateTime = (iso) => (iso ? new Date(iso).toLocaleString() : '')

export function useObjectUrl(file) {
  const [url, setUrl] = useState(null)

  useEffect(() => {
    if (!file) {
      setUrl(null)
      return
    }
    const next = URL.createObjectURL(file)
    setUrl(next)
    return () => URL.revokeObjectURL(next)
  }, [file])

  return url
}