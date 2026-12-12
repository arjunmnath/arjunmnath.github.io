'use client'

import { PostCover } from './post-cover'
import Link from 'next/link'
import { useMemo, useState } from 'react'

type Entry = { slug: string; href: string; type: string; date: string; readingTime: string; title: string; description: string }

export function WritingSearch({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return entries
    return entries.filter((entry) => `${entry.title} ${entry.description} ${entry.type}`.toLowerCase().includes(term))
  }, [entries, query])

  return (
    <section aria-label="Writing archive">
      <details className="archive-search" onToggle={event => {
        if (!event.currentTarget.open) setQuery('')
      }}>
        <summary>Search writing</summary>
        <input id="writing-search" className="writing-search" aria-label="Search writing" type="search"
          placeholder="Try “transformers” or “interactive”" value={query}
          onChange={event => setQuery(event.target.value)} />
      </details>
      <div className="writing-list" aria-live="polite">
        {filtered.map(entry => (
          <Link className="writing-row" href={entry.href} key={entry.href}>
            <PostCover slug={entry.slug} />
            <div>
              <span className="note-date">{entry.type} · {entry.readingTime}</span>
              <h2>{entry.title}</h2>
              <p>{entry.description}</p>
              {entry.date && <time className="writing-date" dateTime={entry.date}>{entry.date}</time>}
            </div>
            <span className="row-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
        {!filtered.length && <p className="empty-search">No writing matches “{query}”. Try another term.</p>}
      </div>
    </section>
  )
}
