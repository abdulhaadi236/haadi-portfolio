// Sitemap for search engines — https://haadih.netlify.app/sitemap.xml
import { works } from './data/works'
import { commercial } from './data/commercial'

const BASE = 'https://haadih.netlify.app'
const ROUTES = ['', '/about', '/work', '/work/showreel', '/work/visual-arts', '/work/commercial', '/contact']

export default function sitemap() {
  const pages = [...ROUTES, ...works.map((w) => `/work/visual-arts/${w.slug}`), ...commercial.map((p) => `/work/commercial/${p.slug}`)]
  return pages.map((route) => ({ url: `${BASE}${route}`, lastModified: new Date() }))
}
