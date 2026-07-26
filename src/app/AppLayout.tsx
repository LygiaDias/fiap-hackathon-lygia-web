import { useProfile } from '@/modules/profile/presentation/ProfileContext'
import { AppShell } from '@/shared/ui/AppShell'

export function AppLayout() {
  const { profile } = useProfile()
  const firstName = profile.name.trim().split(' ')[0]

  return <AppShell greeting={firstName ? `Olá, ${firstName}` : undefined} />
}
