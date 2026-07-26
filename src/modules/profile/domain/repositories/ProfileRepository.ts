import type { UserProfile } from '../entities/UserProfile'

export interface ProfileRepository {
  get(): UserProfile
  save(profile: UserProfile): void
}
