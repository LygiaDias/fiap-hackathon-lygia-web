import { useNavigate } from 'react-router-dom'
import { IconArrowLeft } from './icons'

interface BackButtonProps {
  /** Destination to navigate to. A fixed route is more predictable than history back for this audience. */
  to: string
  label?: string
}

export function BackButton({ to, label = 'Voltar' }: BackButtonProps) {
  const navigate = useNavigate()
  return (
    <button type="button" className="back-button" onClick={() => navigate(to)}>
      <IconArrowLeft size={20} />
      {label}
    </button>
  )
}
