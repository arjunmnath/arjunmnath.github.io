import { sitePath } from '@/lib/site-url'
import Link from 'next/link'
import { links } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a href={links.email}>contact.arjunmnath@gmail.com</a>
      <span className="footer-divider" />
      <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      <a href={links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
      <Link href="/writing/getting-started">Site guide</Link>
      <a href={sitePath("/feed.xml")}>RSS ↗</a>
      <span className="footer-note">A. MANJUNATH&nbsp;&nbsp; / &nbsp;&nbsp;AI × ROBOTICS</span>
    </footer>
  )
}
