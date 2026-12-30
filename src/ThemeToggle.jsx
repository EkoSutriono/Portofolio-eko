import { useEffect, useLayoutEffect, useState } from 'react'

const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')

function savedTheme() {
  try { return localStorage.getItem('theme') }
  catch { return null }
}

export default function ThemeToggle({ id }) {
  const [choice, setChoice] = useState(savedTheme)
  const [systemDark, setSystemDark] = useState(systemTheme.matches)
  const dark = choice ? choice === 'dark' : systemDark

  useEffect(() => {
    if (choice) return
    const followSystem = event => setSystemDark(event.matches)
    systemTheme.addEventListener('change', followSystem)
    return () => systemTheme.removeEventListener('change', followSystem)
  }, [choice])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = dark ? 'dark' : 'light'
    root.style.colorScheme = root.dataset.theme
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--sky-top').trim()
  }, [dark])

  function toggle() {
    const next = dark ? 'light' : 'dark'
    setChoice(next)
    try { localStorage.setItem('theme', next) }
    catch { /* The selection still applies to this page. */ }
  }

  const label = id ? 'Mode gelap' : 'Dark mode'
  return (
    <button className="theme-toggle" type="button" onClick={toggle}
      aria-label={label} aria-pressed={dark}
      title={dark ? (id ? 'Mode terang' : 'Light mode') : label}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 32 32" fill="currentColor">
        {dark ? (
          <>
            <circle cx="16" cy="16" r="7.5" />
            <path d="M16 2v3M16 27v3M2 16h3M27 16h3M6 6l2.3 2.3m15.4 15.4L26 26M6 26l2.3-2.3M23.7 8.3L26 6"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M17 3a13 13 0 1 0 12 17Q18 24 14 14Q12 8 17 3Z" />
            <path d="M24 2q.5 6 6 6q-5.5.5-6 6q-.5-5.5-6-6q5.5 0 6-6" fill="var(--gold)" />
          </>
        )}
      </svg>
    </button>
  )
}
