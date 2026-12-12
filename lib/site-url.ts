export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export function sitePath(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || '') + path
}

export function siteHref(path: string) {
  return new URL(sitePath(path), siteUrl).toString()
}
