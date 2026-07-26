import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { PreferencesProvider } from '../PreferencesContext'
import { ToastProvider } from '@/shared/contexts/ToastContext'
import { ConfirmationProvider } from '@/shared/contexts/ConfirmationContext'
import { PersonalizationPanel } from './PersonalizationPanel'

function renderPanel() {
  return render(
    <PreferencesProvider>
      <ToastProvider>
        <ConfirmationProvider requireConfirmation={true}>
          <PersonalizationPanel />
        </ConfirmationProvider>
      </ToastProvider>
    </PreferencesProvider>,
  )
}

describe('PersonalizationPanel', () => {
  it('has no obvious accessibility violations', async () => {
    const { container } = renderPanel()
    const results = await axe(container)
    expect(results.violations).toEqual([])
  })

  it('lets the user choose a larger font size, applied instantly to <html>', async () => {
    const user = userEvent.setup()
    renderPanel()

    await user.click(screen.getByRole('radio', { name: 'Extra grande' }))

    expect(document.documentElement.getAttribute('data-font-scale')).toBe('x-large')
  })

  it('asks for confirmation before restoring default preferences', async () => {
    const user = userEvent.setup()
    renderPanel()

    await user.click(screen.getByRole('radio', { name: 'Extra grande' }))
    await user.click(screen.getByRole('button', { name: 'Restaurar padrões' }))

    expect(screen.getByRole('heading', { name: 'Restaurar padrões' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Restaurar' }))

    expect(document.documentElement.getAttribute('data-font-scale')).toBe('medium')
  })
})
