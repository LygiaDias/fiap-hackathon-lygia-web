import { useEffect, useRef, type ReactNode } from 'react'

interface ModalProps {
  open: boolean
  titleId: string
  onDismiss: () => void
  children: ReactNode
}

/**
 * Thin wrapper around the native <dialog> element: it gets focus trapping,
 * Escape-to-close and top-layer rendering for free, which matters a lot
 * for a low-friction, predictable experience.
 */
export function Modal({ open, titleId, onDismiss, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      // jsdom (used in tests) doesn't implement showModal()/close() yet — degrade gracefully.
      if (typeof dialog.showModal === 'function') {
        dialog.showModal()
      } else {
        dialog.setAttribute('open', '')
      }
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close()
      } else {
        dialog.removeAttribute('open')
      }
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onDismiss()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onDismiss()
      }}
      onClose={onDismiss}
    >
      <div className="modal__content">{children}</div>
    </dialog>
  )
}
