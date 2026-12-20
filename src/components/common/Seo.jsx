import { useEffect } from 'react'
import useFetch from '../../hooks/useFetch'
import { getSocialLinks } from '../../services/portfolioService'

const SITE_NAME = 'Developer Portfolio'
const SITE_URL = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')

function setMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({ title = SITE_NAME, description, image, type = 'website', noindex = false }) {
  useEffect(() => {
    const url = `${SITE_URL}${window.location.pathname}`
    const picture = image || `${SITE_URL}/og-image.png`

    document.title = title
    setCanonical(url)
    setMeta('name', 'description', description)

    setMeta('property', 'og:type', type)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', picture)

    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', picture)
  }, [title, description, image, type])

  useEffect(() => {
    if (!noindex) return undefined
    const el = document.createElement('meta')
    el.setAttribute('name', 'robots')
    el.setAttribute('content', 'noindex, nofollow')
    document.head.appendChild(el)
    return () => el.remove()
  }, [noindex])

  return null
}

// Structured data so Google can show your name, photo and profiles.
export function PersonSchema({ profile }) {
  const { data: socialLinks } = useFetch(getSocialLinks, [])

  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.full_name,
      jobTitle: profile.title,
      description: profile.short_intro,
      image: profile.avatar_url || undefined,
      url: SITE_URL,
      sameAs: (socialLinks ?? []).map((l) => l.url).filter((u) => u.startsWith('https://')),
    }

    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.textContent = JSON.stringify(data)
    document.head.appendChild(el)
    return () => el.remove()
  }, [profile, socialLinks])

  return null
}