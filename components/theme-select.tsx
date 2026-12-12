'use client'

import { useEffect, useState } from 'react'

export function ThemeSelect() {
  const [choice, setChoice] = useState('system')

  useEffect(() => {
    setChoice(document.documentElement.dataset.theme ?? 'system')

    function sync(event: StorageEvent) {
      if (event.storageArea !== window.localStorage || (event.key !== 'theme' && event.key !== null)) return
      const value = event.newValue
      if (value === 'light' || value === 'dark') {
        document.documentElement.dataset.theme = value
        setChoice(value)
      } else {
        delete document.documentElement.dataset.theme
        setChoice('system')
      }
    }

    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function change(value: string) {
    setChoice(value)
    if (value === 'system') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = value

    try {
      if (value === 'system') localStorage.removeItem('theme')
      else localStorage.setItem('theme', value)
    } catch {
      // The current page can still use the selected theme when storage is unavailable.
    }
  }

  return (
    <fieldset className="theme-switch">
      <legend className="sr-only">Color theme</legend>
      {['Auto', 'Light', 'Dark'].map(label => {
        const value = label === 'Auto' ? 'system' : label.toLowerCase()
        return (
          <label key={value}>
            <input className="sr-only" type="radio" name="color-theme" value={value}
              checked={choice === value} onChange={() => change(value)} />
            <span>{label}</span>
          </label>
        )
      })}
    </fieldset>
  )
}
