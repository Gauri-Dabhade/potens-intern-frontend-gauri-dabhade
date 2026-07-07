// A small, consistent line-icon set — 1.75 stroke, rounded caps/joins, 24×24 viewBox.
// Built custom instead of emoji: emoji render inconsistently across OS/browsers and
// read as unpolished for a "professional" civic product.

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export function PotholeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M2 17h20" />
      <path d="M2 17c1.5-1 2-3 4-3s2.5 2 4 2 2-2.5 4-2 2.5 2.5 4 2 2-1 2-1" />
      <ellipse cx="12" cy="9" rx="5" ry="3.2" />
    </svg>
  )
}

export function GarbageIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 7h16" />
      <path d="M9 4h6l1 3H8l1-3Z" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  )
}

export function StreetlightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 2v4" />
      <path d="M8 6h8l-1.5 3h-5L8 6Z" />
      <path d="M12 9v11" />
      <path d="M8 20h8" />
      <path d="M15 9.5c2 .5 3.5 2 3.5 4" strokeDasharray="1 3" />
    </svg>
  )
}

export function WaterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3c3 4 6 7.2 6 11a6 6 0 0 1-12 0c0-3.8 3-7 6-11Z" />
      <path d="M9.5 15c0 1.5 1 2.5 2.2 2.7" />
    </svg>
  )
}

export function DrainageIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v17M4.4 8h15.2M4.4 16h15.2" />
    </svg>
  )
}

export function StrayIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <ellipse cx="12" cy="16" rx="4.2" ry="3.2" />
      <circle cx="7.2" cy="10.5" r="1.6" />
      <circle cx="10.6" cy="7.8" r="1.6" />
      <circle cx="13.4" cy="7.8" r="1.6" />
      <circle cx="16.8" cy="10.5" r="1.6" />
    </svg>
  )
}

export function TreeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 22v-7" />
      <path d="M12 15 8 19" strokeDasharray="1.5 2.5" />
      <path d="M12 3 6.5 11h3L7 17h10l-2.5-6h3L12 3Z" />
    </svg>
  )
}

export function OtherIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 3v18" />
      <path d="M6 4h11l-2 3.5L17 11H6" />
    </svg>
  )
}

export function ClipboardIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <rect x="6" y="4.5" width="12" height="16" rx="1.6" />
      <path d="M9 4.5V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v.5" />
      <path d="M9 11h6M9 14.5h6M9 17.5h3.5" />
    </svg>
  )
}

export function ChevronLeftIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  )
}
