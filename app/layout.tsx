import type { Metadata, Viewport } from 'next'
import './globals.css'

import { siteHref, siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Arjun Manjunath — AI & Robotics Researcher', template: '%s | Arjun Manjunath' },
  description: 'Research, projects, and interactive field notes by Arjun Manjunath, an AI and robotics researcher.',
  applicationName: 'Arjun Manjunath — Research Portfolio',
  openGraph: { type: 'website', siteName: 'Arjun Manjunath', title: 'Arjun Manjunath — AI & Robotics Researcher', description: 'Research, projects, and interactive field notes.', images: [{ url: siteHref('/opengraph-image'), width: 1200, height: 630, alt: 'Arjun Manjunath — AI and robotics research portfolio' }] },
  twitter: { card: 'summary_large_image', title: 'Arjun Manjunath — AI & Robotics Researcher', description: 'Research, projects, and interactive field notes.', images: [siteHref('/opengraph-image')] },
  alternates: { canonical: siteHref('/'), types: { 'application/rss+xml': siteHref('/feed.xml') } },
}

export const viewport: Viewport = { colorScheme: 'light dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head>
      <script dangerouslySetInnerHTML={{ __html: `try {
        const theme = localStorage.getItem('theme')
        if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme
      } catch {}` }} />
    </head>
    <body><a className="skip-link" href="#main-content">Skip to content</a>{children}</body></html>
}
