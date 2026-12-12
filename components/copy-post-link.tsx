'use client'

import { useState } from 'react'

export function CopyPostLink() {
  const [status, setStatus] = useState('')
  const [manualUrl, setManualUrl] = useState('')

  async function copyLink() {
    const url = new URL(window.location.pathname, window.location.origin).href
    try {
      await navigator.clipboard.writeText(url)
      setManualUrl('')
      setStatus('Link copied.')
    } catch {
      setManualUrl(url)
      setStatus('Select and copy the URL below.')
    }
  }

  return (
    <div>
      <button className="post-action" type="button" onClick={copyLink}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13.5a4 4 0 0 0 5.7 0l3.5-3.5a4 4 0 0 0-5.7-5.7l-2 2" />
          <path d="M14 10.5a4 4 0 0 0-5.7 0L4.8 14a4 4 0 0 0 5.7 5.7l2-2" />
        </svg>
        Copy link
      </button>
      <p className="post-action-status" role="status">{status}</p>
      {manualUrl && <input aria-label="Article URL" value={manualUrl} readOnly
        onFocus={event => event.currentTarget.select()} />}
    </div>
  )
}
