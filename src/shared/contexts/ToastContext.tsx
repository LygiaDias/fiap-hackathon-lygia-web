import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { Toast } from '../ui/Toast'

export type ToastTone = 'success' | 'info' | 'error'

interface ToastItem {
  id: string
  message: string
  tone: ToastTone
}

interface ToastContextValue {
  /** Shows a toast AND announces it to screen readers, regardless of visual preferences. */
  notify(message: string, tone?: ToastTone): void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const AUTO_DISMISS_MS = 5000

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [announcement, setAnnouncement] = useState('')
  const counter = useRef(0)

  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    counter.current += 1
    const id = `toast-${counter.current}`
    setToasts((current) => [...current, { id, message, tone }])
    // Re-trigger aria-live even for a repeated message.
    setAnnouncement('')
    window.setTimeout(() => setAnnouncement(message), 30)
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, AUTO_DISMISS_MS)
  }, [])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="sr-only" aria-live="polite" role="status">
        {announcement}
      </div>
      <div className="toast-list" aria-hidden="true">
        {toasts.map((toast) => (
          <Toast key={toast.id} message={toast.message} tone={toast.tone} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast deve ser usado dentro de um ToastProvider.')
  }
  return context
}
