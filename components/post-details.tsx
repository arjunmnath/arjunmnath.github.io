import { sitePath } from '@/lib/site-url'
import { CopyPostLink } from './copy-post-link'

export function PostDetails({ slug, readingTime, tags }: {
  readingTime: string
  tags: string[]
  slug: string
}) {
  return (
    <aside className="masthead-meta" aria-label="Article details">
      <dl>
        <div><dt>Author</dt><dd>Arjun Manjunath</dd></div>
        <div><dt>Reading time</dt><dd>{readingTime}</dd></div>
        <div><dt>Tags</dt><dd><ul className="post-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul></dd></div>
      </dl>
      <div className="post-actions">
        <CopyPostLink />
        <a className="post-action" href={sitePath(`/pdfs/${slug}.pdf`)} download>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4" />
          </svg>
          Download PDF
        </a>
      </div>
    </aside>
  )
}
