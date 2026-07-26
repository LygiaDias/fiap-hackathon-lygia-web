import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { ConfirmDialog, type ConfirmRequest } from '../ui/ConfirmDialog'

export interface ConfirmOptions extends ConfirmRequest {
  /** Destructive/irreversible actions must always confirm, regardless of the user's preference. */
  force?: boolean
}

interface ConfirmationContextValue {
  confirm(options: ConfirmOptions): Promise<boolean>
}

const ConfirmationContext = createContext<ConfirmationContextValue | null>(null)

interface ConfirmationProviderProps {
  children: ReactNode
  /** Whether non-destructive actions should also prompt for confirmation (user preference). */
  requireConfirmation: boolean
}

export function ConfirmationProvider({ children, requireConfirmation }: ConfirmationProviderProps) {
  const [request, setRequest] = useState<ConfirmRequest | null>(null)
  const resolveRef = useRef<((value: boolean) => void) | null>(null)

  const confirm = useCallback(
    (options: ConfirmOptions): Promise<boolean> => {
      if (!options.force && !requireConfirmation) {
        return Promise.resolve(true)
      }
      return new Promise<boolean>((resolve) => {
        resolveRef.current = resolve
        setRequest(options)
      })
    },
    [requireConfirmation],
  )

  const settle = useCallback((value: boolean) => {
    resolveRef.current?.(value)
    resolveRef.current = null
    setRequest(null)
  }, [])

  const value = useMemo(() => ({ confirm }), [confirm])

  return (
    <ConfirmationContext.Provider value={value}>
      {children}
      <ConfirmDialog request={request} onConfirm={() => settle(true)} onCancel={() => settle(false)} />
    </ConfirmationContext.Provider>
  )
}

export function useConfirmation(): ConfirmationContextValue {
  const context = useContext(ConfirmationContext)
  if (!context) {
    throw new Error('useConfirmation deve ser usado dentro de um ConfirmationProvider.')
  }
  return context
}
