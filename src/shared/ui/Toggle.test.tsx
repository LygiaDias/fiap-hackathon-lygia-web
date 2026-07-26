import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Toggle } from './Toggle'

describe('Toggle', () => {
  it('renders as an accessible switch reflecting the checked state', () => {
    render(<Toggle id="motion" label="Reduzir animações" checked={false} onChange={vi.fn()} />)
    const toggle = screen.getByRole('switch', { name: 'Reduzir animações' })
    expect(toggle).not.toBeChecked()
  })

  it('calls onChange with the new value when toggled', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<Toggle id="motion" label="Reduzir animações" checked={false} onChange={onChange} />)

    await user.click(screen.getByRole('switch', { name: 'Reduzir animações' }))
    expect(onChange).toHaveBeenCalledWith(true)
  })
})
