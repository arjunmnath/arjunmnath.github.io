'use client'

import { useEffect, useRef, useState } from 'react'

type Item = { href: string; label: string }

export function ArticleContents({ items }: { items: Item[] }) {
  const navRef = useRef<HTMLElement>(null)
  const [position, setPosition] = useState({ percent: 0, active: '', pastContents: false })

  useEffect(() => {
    const nav = navRef.current
    const main = nav?.closest('main')
    if (!nav || !main) return

    const headings = items.flatMap(({ href }) => {
      const heading = document.getElementById(href.slice(1))
      return heading && main.contains(heading) ? [{ href, heading }] : []
    })

    let end: Element = main.querySelector('article') ?? main
    // MDX can append references and footnotes immediately after main.
    for (let next = main.nextElementSibling; next?.matches('.references, [data-footnotes]'); next = next.nextElementSibling) {
      end = next
    }

    let frame: number | undefined
    function update() {
      frame = undefined
      if (!nav || !main) return
      const readingLine = Math.min(144, window.innerHeight / 4)
      const start = main.getBoundingClientRect().top
      const finish = end.getBoundingClientRect().bottom - window.innerHeight
      const distance = Math.max(1, finish - start)
      const percent = Math.round(Math.max(0, Math.min(100, -start / distance * 100)))
      let active = ''
      for (const { href, heading } of headings) {
        const top = heading.getBoundingClientRect().top
        if (top <= readingLine || (percent === 100 && top < window.innerHeight)) active = href
      }
      const pastContents = nav.getBoundingClientRect().bottom < readingLine
      setPosition(previous =>
        previous.percent === percent && previous.active === active && previous.pastContents === pastContents
          ? previous
          : { percent, active, pastContents },
      )
    }

    function schedule() {
      if (frame === undefined) frame = window.requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(main)
    observer.observe(end)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    schedule()

    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [items])

  const current = items.find(item => item.href === position.active)

  return (
    <div className="article-navigation">
      <nav ref={navRef} id="article-contents" className="article-contents" aria-label="On this page" tabIndex={-1}>
        <p className="article-contents-title">On this page</p>
        <ol>
          {items.map(item => (
            <li key={item.href}>
              <a href={item.href} aria-current={item.href === position.active ? 'location' : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="article-contents-progress" aria-hidden="true">{position.percent}% read</p>
      </nav>
      <div className="reading-progress" role="progressbar" aria-label="Article reading position"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={position.percent}>
        <span style={{ width: position.percent + '%' }} />
      </div>
      {position.pastContents && (
        <a className="reading-position-link" href="#article-contents">
          <span>{current?.label ?? 'On this page'}</span>
          <span>{position.percent}% ↑</span>
          <span className="sr-only"> · Back to contents</span>
        </a>
      )}
    </div>
  )
}
