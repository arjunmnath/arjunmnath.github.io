import { writingEntries } from '@/lib/site-data'
import { siteHref, siteUrl } from '@/lib/site-url'

const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')

export const dynamic = 'force-static'

export function GET() {
  const items = writingEntries.filter((entry) => !entry.guide).map((entry) => `    <item><title>${escapeXml(entry.title)}</title><link>${siteHref(entry.href + '/')}</link><guid>${siteHref(entry.href + '/')}</guid><description>${escapeXml(entry.description)}</description></item>`).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Arjun Manjunath — Field notes</title><link>${siteUrl}</link><description>Research notes and interactive explainers on AI and robotics.</description>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
