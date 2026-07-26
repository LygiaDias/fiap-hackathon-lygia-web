import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { localStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import { LocalProfileRepository } from '../infra/LocalProfileRepository'
import { GetProfile } from '../domain/usecases/GetProfile'
import { UpdateProfile } from '../domain/usecases/UpdateProfile'
import type { UserProfile } from '../domain/entities/UserProfile'

const repository = new LocalProfileRepository(localStorageClient)
const getProfileUseCase = new GetProfile(repository)
const updateProfileUseCase = new UpdateProfile(repository)

interface ProfileContextValue {
  profile: UserProfile
  update(partial: Partial<UserProfile>): void
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => getProfileUseCase.execute())

  const update = useCallback((partial: Partial<UserProfile>) => {
    setProfile(updateProfileUseCase.execute(partial))
  }, [])

  const value = useMemo(() => ({ profile, update }), [profile, update])

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext)
  if (!context) {
    throw new Error('useProfile deve ser usado dentro de um ProfileProvider.')
  }
  return context
}
