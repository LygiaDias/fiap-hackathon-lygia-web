import { Modal } from './Modal'
import { Button } from './Button'

export interface ConfirmRequest {
  title: string
  message: string
  tone?: 'default' | 'danger'
  confirmLabel?: string
  cancelLabel?: string
}

interface ConfirmDialogProps {
  request: ConfirmRequest | null
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ request, onConfirm, onCancel }: ConfirmDialogProps) {
  const titleId = 'confirm-dialog-title'

  return (
    <Modal open={request !== null} titleId={titleId} onDismiss={onCancel}>
      {request && (
        <>
          <h2 id={titleId}>{request.title}</h2>
          <p>{request.message}</p>
          <div className="modal__actions">
            <Button variant="secondary" onClick={onCancel} autoFocus>
              {request.cancelLabel ?? 'Cancelar'}
            </Button>
            <Button variant={request.tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm}>
              {request.confirmLabel ?? 'Confirmar'}
            </Button>
          </div>
        </>
      )}
    </Modal>
  )
}
