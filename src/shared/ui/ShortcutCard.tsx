import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ShortcutCardProps {
  to: string
  icon: ReactNode
  title: string
  description: string
}

export function ShortcutCard({ to, icon, title, description }: ShortcutCardProps) {
  return (
    <Link to={to} className="shortcut-card">
      <span className="shortcut-card__icon">{icon}</span>
      <span className="shortcut-card__text">
        <span className="shortcut-card__title">{title}</span>
        <span className="shortcut-card__description">{description}</span>
      </span>
    </Link>
  )
}
