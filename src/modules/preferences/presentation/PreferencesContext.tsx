import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { localStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import { LocalPreferencesRepository } from '../infra/LocalPreferencesRepository'
import { GetPreferences } from '../domain/usecases/GetPreferences'
import { UpdatePreferences } from '../domain/usecases/UpdatePreferences'
import { ResetPreferences } from '../domain/usecases/ResetPreferences'
import type { UserPreferences } from '../domain/entities/UserPreferences'

const repository = new LocalPreferencesRepository(localStorageClient)
const getPreferences = new GetPreferences(repository)
const updatePreferencesUseCase = new UpdatePreferences(repository)
const resetPreferencesUseCase = new ResetPreferences(repository)

interface PreferencesContextValue {
  preferences: UserPreferences
  update(partial: Partial<UserPreferences>): void
  reset(): void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => getPreferences.execute())

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-font-scale', preferences.fontScale)
    root.setAttribute('data-contrast', preferences.contrast)
    root.setAttribute('data-spacing', preferences.spacing)
    root.setAttribute('data-interface-mode', preferences.interfaceMode)
    root.setAttribute('data-reduce-motion', String(preferences.reduceMotion))
    root.setAttribute('data-reinforced-feedback', String(preferences.reinforcedFeedback))
  }, [preferences])

  const update = useCallback((partial: Partial<UserPreferences>) => {
    setPreferences(updatePreferencesUseCase.execute(partial))
  }, [])

  const reset = useCallback(() => {
    setPreferences(resetPreferencesUseCase.execute())
  }, [])

  const value = useMemo(() => ({ preferences, update, reset }), [preferences, update, reset])

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext)
  if (!context) {
    throw new Error('usePreferences deve ser usado dentro de um PreferencesProvider.')
  }
  return context
}
