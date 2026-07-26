import type { ReactNode } from 'react'
import { PreferencesProvider, usePreferences } from '@/modules/preferences/presentation/PreferencesContext'
import { ProfileProvider } from '@/modules/profile/presentation/ProfileContext'
import { TasksProvider } from '@/modules/tasks/presentation/TasksContext'
import { ToastProvider } from '@/shared/contexts/ToastContext'
import { ConfirmationProvider } from '@/shared/contexts/ConfirmationContext'

function ConfirmationBridge({ children }: { children: ReactNode }) {
  const { preferences } = usePreferences()
  return <ConfirmationProvider requireConfirmation={preferences.extraConfirmation}>{children}</ConfirmationProvider>
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <PreferencesProvider>
      <ToastProvider>
        <ConfirmationBridge>
          <ProfileProvider>
            <TasksProvider>{children}</TasksProvider>
          </ProfileProvider>
        </ConfirmationBridge>
      </ToastProvider>
    </PreferencesProvider>
  )
}
