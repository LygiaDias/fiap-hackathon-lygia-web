import type { ToastTone } from '../contexts/ToastContext'

interface ToastProps {
  message: string
  tone: ToastTone
}

const TONE_ICON: Record<ToastTone, string> = {
  success: '✓',
  info: 'ℹ',
  error: '⚠',
}

export function Toast({ message, tone }: ToastProps) {
  return (
    <div className="toast" data-tone={tone}>
      <span className="toast__icon" aria-hidden="true">
        {TONE_ICON[tone]}
      </span>
      <span className="toast__message">{message}</span>
    </div>
  )
}
