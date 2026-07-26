import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmDialog, type ConfirmRequest } from './ConfirmDialog'

const request: ConfirmRequest = {
  title: 'Excluir tarefa',
  message: 'Tem certeza?',
  tone: 'danger',
  confirmLabel: 'Excluir',
  cancelLabel: 'Cancelar',
}

describe('ConfirmDialog', () => {
  it('renders nothing when there is no pending request', () => {
    render(<ConfirmDialog request={null} onConfirm={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.queryByText('Excluir tarefa')).not.toBeInTheDocument()
  })

  it('renders the request and calls onCancel when Cancelar is clicked', async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    render(<ConfirmDialog request={request} onConfirm={vi.fn()} onCancel={onCancel} />)

    expect(screen.getByText('Excluir tarefa')).toBeInTheDocument()
    expect(screen.getByText('Tem certeza?')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(onCancel).toHaveBeenCalledOnce()
  })

  it('calls onConfirm when the confirm button is clicked', async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    render(<ConfirmDialog request={request} onConfirm={onConfirm} onCancel={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Excluir' }))
    expect(onConfirm).toHaveBeenCalledOnce()
  })
})
