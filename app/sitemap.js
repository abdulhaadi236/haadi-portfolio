// Sitemap for search engines — /sitemap.xml
import { works } from './data/works'
import { commercial } from './data/commercial'
import { SITE_URL } from './site'

const ROUTES = ['', '/about', '/work', '/work/showreel', '/work/visual-arts', '/work/commercial', '/contact']

export default function sitemap() {
  const pages = [...ROUTES, ...works.map((w) => `/work/visual-arts/${w.slug}`), ...commercial.map((p) => `/work/commercial/${p.slug}`)]
  return pages.map((route) => ({ url: `${SITE_URL}${route}`, lastModified: new Date() }))
}
