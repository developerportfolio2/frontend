import { mkdirSync, writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), '')
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '')
const apiUrl = process.env.VITE_API_URL || env.VITE_API_URL
const today = new Date().toISOString().slice(0, 10)

async function fetchSlugs() {
  if (!apiUrl) return []
  try {
    const res = await fetch(`${apiUrl}/projects?per_page=50`, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    return (json.data ?? []).map((p) => p.slug).filter(Boolean)
  } catch (error) {
    console.warn(`[sitemap] Could not load projects (${error.message}). Using static pages only.`)
    return []
  }
}

const slugs = await fetchSlugs()
const paths = ['/', '/projects', ...slugs.map((slug) => `/projects/${encodeURIComponent(slug)}`)]

const urls = paths
  .map(
    (path) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

const robots = `User-agent: *
Disallow: /admin
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`

mkdirSync('public', { recursive: true })
writeFileSync('public/sitemap.xml', sitemap)
writeFileSync('public/robots.txt', robots)

console.log(`[sitemap] Wrote ${paths.length} URLs for ${siteUrl}`)