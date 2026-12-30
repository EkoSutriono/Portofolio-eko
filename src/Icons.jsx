export function Arrow({ angle = -45, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      style={{ transform: 'rotate(' + angle + 'deg)' }}>
      <path d="M3 12h17M12 4l8 8-8 8" />
    </svg>
  )
}

export function Star({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M50 0v100M0 50h100M14.6 14.6l70.8 70.8M14.6 85.4l70.8-70.8"
        stroke="currentColor" strokeWidth="17" />
    </svg>
  )
}

export function Globe() {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.45">
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="5" ry="10" />
      <path d="M2 12h20M4 6.2Q12 10 20 6.2M4 17.8Q12 14 20 17.8" />
    </svg>
  )
}
