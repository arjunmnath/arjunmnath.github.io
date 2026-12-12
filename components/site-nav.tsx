import { sitePath } from '@/lib/site-url'
import Link from 'next/link'
import { ThemeSelect } from './theme-select'

export function SiteNav({ active }: { active?: string }) {
  const items = [
    ['Work', '/#work'],
    ['Experience', '/#experience'],
    ['Publication', '/#publications'],
    ['Writing', '/writing'],
    ['About', '/#about'],
  ]

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link className="monogram" href="/" aria-label="Arjun Manjunath home">AM</Link>
        <span className="header-rule" />
        <nav aria-label="Main navigation">
          {items.map(([label, href]) => (
            <Link key={label} className={active === label ? 'nav-link active' : 'nav-link'} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="cv-link" href={sitePath("/Arjun-Manjunath-CV.pdf")} target="_blank" rel="noreferrer">
          CV <span aria-hidden="true">↗</span>
        </a>
        <ThemeSelect />
      </div>
    </header>
  )
}
