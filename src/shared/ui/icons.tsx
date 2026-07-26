interface IconProps {
  size?: number
}

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false,
}

export function IconHome({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
    </svg>
  )
}

export function IconSliders({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <path d="M4 6h9M17 6h3M4 12h5M13 12h7M4 18h11M19 18h1" />
      <circle cx="13" cy="6" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="15" cy="18" r="2" />
    </svg>
  )
}

export function IconChecklist({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <path d="m4 6 1.5 1.5L8 5" />
      <path d="m4 12 1.5 1.5L8 11" />
      <path d="m4 18 1.5 1.5L8 17" />
      <path d="M12 6h8M12 12h8M12 18h8" />
    </svg>
  )
}

export function IconHistory({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l3 2" />
      <path d="M9 2h6" />
    </svg>
  )
}

export function IconUser({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
    </svg>
  )
}

export function IconArrowRight({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconArrowLeft({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} {...base}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  )
}
