import type { MetadataRoute } from 'next'
import { siteHref } from '@/lib/site-url'
import { projects, writingEntries } from '@/lib/site-data'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects', '/writing']
  return [...pages, ...projects.map((project) => `/projects/${project.slug}`), ...writingEntries.map((entry) => entry.href)].map((path) => ({ url: siteHref(path + '/'), changeFrequency: path === '' ? 'monthly' : 'yearly', priority: path === '' ? 1 : 0.7 }))
}
